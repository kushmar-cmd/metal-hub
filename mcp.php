<?php
/*
 * METAL HUB - read-only MCP server (Streamable HTTP transport, stateless, JSON responses).
 * Endpoint: https://metal.kushmar.com/mcp  (rewritten to this file in .htaccess)
 * Described by /.well-known/mcp/server-card.json
 *
 * Tools:
 *   search_metal_hub  - search the site index (materials, glossary terms, topics) and return links
 *   list_pages        - list page URLs from sitemap.xml, optionally filtered by language and text
 */
declare(strict_types=1);

const SERVER_NAME    = 'metal-hub';
const SERVER_VERSION = '1.0.0';
const BASE_URL       = 'https://metal.kushmar.com';
const PROTOCOLS      = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method !== 'POST') {
    // No server-initiated stream: GET is not supported on this stateless server.
    http_response_code(405);
    header('Allow: POST, OPTIONS');
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'Use POST with a JSON-RPC message. See ' . BASE_URL . '/.well-known/mcp/server-card.json']);
    exit;
}

function out(int $status, $body): void {
    http_response_code($status);
    if ($body === null) { exit; }
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function rpc_error($id, int $code, string $msg): array {
    return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $msg]];
}
function rpc_result($id, $result): array {
    return ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result];
}

$raw = file_get_contents('php://input', false, null, 0, 65536);
$msg = json_decode((string)$raw, true);
if (!is_array($msg) || ($msg['jsonrpc'] ?? '') !== '2.0' || !isset($msg['method']) || !is_string($msg['method'])) {
    out(400, rpc_error(null, -32700, 'Parse error: expected one JSON-RPC 2.0 message'));
}
$id     = $msg['id'] ?? null;
$isNote = !array_key_exists('id', $msg);
$params = (isset($msg['params']) && is_array($msg['params'])) ? $msg['params'] : [];

if ($isNote) { out(202, null); }   // notifications (e.g. notifications/initialized) need no reply

function tools(): array {
    return [
        [
            'name' => 'search_metal_hub',
            'title' => 'Search METAL HUB',
            'description' => 'Search the METAL HUB mechanical engineering knowledge base (Hebrew and English): engineering materials, glossary terms, GD&T, tolerances, threads, welding, heat treatment, machining and more. Returns matching entries with a short definition and a link to the page.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'query' => ['type' => 'string', 'description' => 'Search text in Hebrew or English, e.g. "Ti-6Al-4V", "H7/g6", "true position", "חישול".'],
                    'lang'  => ['type' => 'string', 'enum' => ['he', 'en'], 'description' => 'Language of the returned page links. Default: en.'],
                    'limit' => ['type' => 'integer', 'minimum' => 1, 'maximum' => 25, 'description' => 'Maximum results. Default: 10.'],
                ],
                'required' => ['query'],
            ],
            'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false],
        ],
        [
            'name' => 'list_pages',
            'title' => 'List METAL HUB pages',
            'description' => 'List page URLs of METAL HUB from its sitemap, optionally filtered by language and by text in the URL (e.g. "materials/", "machine-", "course").',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'lang'     => ['type' => 'string', 'enum' => ['he', 'en'], 'description' => 'Only Hebrew (root) or English (/en/) pages.'],
                    'contains' => ['type' => 'string', 'description' => 'Only URLs containing this text.'],
                    'limit'    => ['type' => 'integer', 'minimum' => 1, 'maximum' => 500, 'description' => 'Maximum URLs. Default: 100.'],
                ],
            ],
            'annotations' => ['readOnlyHint' => true, 'openWorldHint' => false],
        ],
    ];
}

function lower(string $s): string { return function_exists('mb_strtolower') ? mb_strtolower($s, 'UTF-8') : strtolower($s); }

function entry_url(array $e, string $lang): string {
    $pre = $lang === 'he' ? '/' : '/en/';
    if (!empty($e['matId'])) {
        $id = preg_replace('/[^a-z0-9.\-]/', '-', lower((string)$e['matId']));
        $hits = glob(__DIR__ . '/materials/' . $id . '-*.html') ?: glob(__DIR__ . '/materials/' . $id . '.html') ?: [];
        if ($hits) { return BASE_URL . $pre . 'materials/' . basename($hits[0]); }
    }
    $tab = preg_replace('/[^a-z0-9\-]/', '', (string)($e['tab'] ?? ''));
    if ($tab !== '' && is_file(__DIR__ . '/' . $tab . '.html')) { return BASE_URL . $pre . $tab . '.html'; }
    return BASE_URL . $pre;
}

function search(array $a): array {
    $q = trim((string)($a['query'] ?? ''));
    if ($q === '' || strlen($q) > 200) { throw new InvalidArgumentException('query must be 1-200 characters'); }
    $lang  = (($a['lang'] ?? 'en') === 'he') ? 'he' : 'en';
    $limit = max(1, min(25, (int)($a['limit'] ?? 10)));
    $data  = json_decode((string)@file_get_contents(__DIR__ . '/search-index.json'), true);
    if (!is_array($data)) { throw new RuntimeException('search index unavailable'); }
    $terms = array_values(array_filter(preg_split('/\s+/u', lower($q)) ?: []));
    $ql = lower($q);
    $scored = [];
    foreach ($data as $e) {
        if (!is_array($e)) { continue; }
        $name = lower(($e['he'] ?? '') . ' ' . ($e['en'] ?? ''));
        $all  = $name . ' ' . lower(($e['cat'] ?? '') . ' ' . ($e['def'] ?? '') . ' ' . ($e['sub'] ?? ''));
        $score = 0;
        foreach ($terms as $t) {
            if (strpos($all, $t) === false) { $score = 0; break; }
            $score += strpos($name, $t) !== false ? 3 : 1;
        }
        if ($score === 0) { continue; }
        if (strpos($name, $ql) !== false) { $score += 5; }
        $scored[] = [$score, $e];
    }
    usort($scored, fn($x, $y) => $y[0] <=> $x[0]);
    $res = [];
    foreach (array_slice($scored, 0, $limit) as [$s, $e]) {
        $res[] = [
            'name_he' => (string)($e['he'] ?? ''), 'name_en' => (string)($e['en'] ?? ''),
            'category' => (string)($e['cat'] ?? ''), 'summary' => (string)($e['def'] ?? ''),
            'url' => entry_url($e, $lang),
        ];
    }
    return ['query' => $q, 'count' => count($res), 'results' => $res];
}

function list_pages(array $a): array {
    $lang  = $a['lang'] ?? null;
    $has   = isset($a['contains']) ? (string)$a['contains'] : '';
    $limit = max(1, min(500, (int)($a['limit'] ?? 100)));
    $xml = (string)@file_get_contents(__DIR__ . '/sitemap.xml');
    preg_match_all('#<loc>([^<]+)</loc>#', $xml, $m);
    $urls = [];
    foreach (array_unique($m[1]) as $u) {
        $isEn = strpos($u, BASE_URL . '/en/') === 0;
        if ($lang === 'en' && !$isEn) { continue; }
        if ($lang === 'he' && $isEn) { continue; }
        if ($has !== '' && stripos($u, $has) === false) { continue; }
        $urls[] = $u;
    }
    return ['total' => count($urls), 'urls' => array_slice($urls, 0, $limit)];
}

switch ($msg['method']) {
    case 'initialize':
        $req = (string)($params['protocolVersion'] ?? '');
        out(200, rpc_result($id, [
            'protocolVersion' => in_array($req, PROTOCOLS, true) ? $req : PROTOCOLS[0],
            'capabilities' => ['tools' => ['listChanged' => false]],
            'serverInfo' => ['name' => SERVER_NAME, 'title' => 'METAL HUB', 'version' => SERVER_VERSION, 'websiteUrl' => BASE_URL . '/'],
            'instructions' => 'Read-only search over METAL HUB, a Hebrew/English mechanical engineering knowledge portal. Cite the returned URLs. Values are for reference; verify against the relevant standard before engineering use.',
        ]));
    case 'ping':
        out(200, rpc_result($id, new stdClass()));
    case 'tools/list':
        out(200, rpc_result($id, ['tools' => tools()]));
    case 'tools/call':
        $name = (string)($params['name'] ?? '');
        $args = (isset($params['arguments']) && is_array($params['arguments'])) ? $params['arguments'] : [];
        try {
            if ($name === 'search_metal_hub')  { $r = search($args); }
            elseif ($name === 'list_pages')    { $r = list_pages($args); }
            else { out(200, rpc_error($id, -32602, 'Unknown tool: ' . $name)); }
            out(200, rpc_result($id, [
                'content' => [['type' => 'text', 'text' => json_encode($r, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT)]],
                'structuredContent' => $r,
                'isError' => false,
            ]));
        } catch (Throwable $e) {
            out(200, rpc_result($id, ['content' => [['type' => 'text', 'text' => 'Error: ' . $e->getMessage()]], 'isError' => true]));
        }
    default:
        out(200, rpc_error($id, -32601, 'Method not found: ' . $msg['method']));
}
