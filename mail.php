<?php
/**
 * Envio autenticado via SMTP (PHP puro, sem PHPMailer)
 * DMABE - Gestão de Benefícios
 * 
 * Configuração:
 * - SMTP: smtp.kinghost.net
 * - Porta: 587
 * - Email: noreply@dmabe.com.br
 * - Senha: No!responda25
 */

// ======== PRODUÇÃO: NÃO MOSTRAR ERROS NA TELA ========
ini_set('display_errors', 0);
error_reporting(0);

// ======== HEADERS JSON E CORS ========
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Tratar requisições OPTIONS (CORS preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// ======== LOG SIMPLES PARA DIAGNÓSTICO ========
$debug_file = __DIR__ . '/email-debug.log';
function dbg($msg) {
    global $debug_file;
    $line = '[' . date('Y-m-d H:i:s') . '] ' . $msg . PHP_EOL;
    @file_put_contents($debug_file, $line, FILE_APPEND);
}

// ======== CONFIGURAÇÕES SMTP ========
$smtp_host = 'smtp.kinghost.net';
$smtp_port = 587;
$smtp_user = 'noreply@dmabe.com.br';
$smtp_pass = 'No!responda25';
$destino   = 'contato@dmabe.com.br'; // Ajuste conforme necessário

dbg("SMTP_HOST={$smtp_host}; SMTP_PORT={$smtp_port}; SMTP_USER={$smtp_user}; MAIL_TO={$destino}");

// ======== SÓ ACEITA POST ========
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método não permitido']);
    dbg("FALHA: método não permitido ({$_SERVER['REQUEST_METHOD']}).");
    exit;
}

// ======== HONEYPOT (anti-bot simples) ========
$input = file_get_contents('php://input');
$data = json_decode($input, true);

// Se não conseguir decodificar JSON, tentar POST tradicional
if (!$data) {
    $data = $_POST;
}

if (!empty($data['website'])) {
    // bot detectado: finge que deu certo
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Email enviado com sucesso!']);
    dbg("HONEYPOT acionado, ignorando envio.");
    exit;
}

// ======== VALIDAÇÃO DOS CAMPOS ========
function sanitize($v) {
    return trim(htmlspecialchars($v, ENT_QUOTES, 'UTF-8'));
}

$companyName = sanitize(isset($data['companyName']) ? $data['companyName'] : '');
$responsibleName = sanitize(isset($data['responsibleName']) ? $data['responsibleName'] : '');
$phone = sanitize(isset($data['phone']) ? $data['phone'] : '');
$email = trim(isset($data['email']) ? $data['email'] : '');
$message = trim(isset($data['message']) ? $data['message'] : '');

// Campos obrigatórios
if ($companyName === '' || $responsibleName === '' || $email === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Preencha todos os campos obrigatórios.']);
    dbg("FALHA: campos obrigatórios ausentes.");
    exit;
}

// Valida e-mail
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'E-mail inválido.']);
    dbg("FALHA: e-mail inválido ({$email}).");
    exit;
}

// ======== MONTA CORPO DO E-MAIL ========
$bodyHtml = "
<!DOCTYPE html>
<html>
<head>
    <meta charset='UTF-8'>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #1a472a; color: white; padding: 20px; text-align: center; }
        .content { background-color: #f9f9f9; padding: 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #1a472a; }
        .value { margin-top: 5px; padding: 10px; background-color: white; border-left: 3px solid #1a472a; }
        .footer { margin-top: 20px; padding: 15px; text-align: center; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h2>Novo Contato do Site DMABE</h2>
        </div>
        <div class='content'>
            <div class='field'>
                <div class='label'>Empresa:</div>
                <div class='value'>" . htmlspecialchars($companyName, ENT_QUOTES, 'UTF-8') . "</div>
            </div>
            <div class='field'>
                <div class='label'>Responsável:</div>
                <div class='value'>" . htmlspecialchars($responsibleName, ENT_QUOTES, 'UTF-8') . "</div>
            </div>
            <div class='field'>
                <div class='label'>Telefone/WhatsApp:</div>
                <div class='value'>" . htmlspecialchars($phone, ENT_QUOTES, 'UTF-8') . "</div>
            </div>
            <div class='field'>
                <div class='label'>Email:</div>
                <div class='value'>" . htmlspecialchars($email, ENT_QUOTES, 'UTF-8') . "</div>
            </div>
            <div class='field'>
                <div class='label'>Mensagem:</div>
                <div class='value'>" . nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8')) . "</div>
            </div>
        </div>
        <div class='footer'>
            <p>Este email foi enviado automaticamente pelo formulário de contato do site DMABE.</p>
            <p>Data: " . date('d/m/Y H:i:s') . "</p>
        </div>
    </div>
</body>
</html>
";

$bodyText = "
Novo Contato do Site DMABE

Empresa: {$companyName}
Responsável: {$responsibleName}
Telefone/WhatsApp: {$phone}
Email: {$email}

Mensagem:
{$message}

---
Este email foi enviado automaticamente pelo formulário de contato do site DMABE.
Data: " . date('d/m/Y H:i:s') . "
";

$boundary = "==B_" . md5(uniqid((string)mt_rand(), true));

$headersData = [];
$headersData[] = "From: DMABE - Site <{$smtp_user}>";
$headersData[] = "Reply-To: {$responsibleName} <{$email}>";
$headersData[] = "MIME-Version: 1.0";
$headersData[] = "Content-Type: multipart/alternative; boundary=\"{$boundary}\"";

$data_email  = implode("\r\n", $headersData) . "\r\n\r\n";
$data_email .= "--{$boundary}\r\n";
$data_email .= "Content-Type: text/plain; charset=UTF-8\r\n\r\n";
$data_email .= $bodyText . "\r\n\r\n";
$data_email .= "--{$boundary}\r\n";
$data_email .= "Content-Type: text/html; charset=UTF-8\r\n\r\n";
$data_email .= $bodyHtml . "\r\n\r\n";
$data_email .= "--{$boundary}--\r\n";

// ======== FUNÇÕES SMTP ========
function smtp_read($socket) {
    $data = '';
    while ($str = fgets($socket, 515)) {
        $data .= $str;
        if (preg_match('/^\d{3}\s/', $str)) {
            break;
        }
    }
    return $data;
}

function smtp_cmd($socket, $cmd = null) {
    if ($cmd !== null) {
        fwrite($socket, $cmd . "\r\n");
    }
    return smtp_read($socket);
}

// ======== CONEXÃO SMTP ========
$remote = $smtp_host . ':' . $smtp_port;

// Abre socket
$socket = @stream_socket_client(
    $remote,
    $errno,
    $errstr,
    10,
    STREAM_CLIENT_CONNECT
);

if (!$socket) {
    http_response_code(500);
    echo json_encode(['error' => 'Não foi possível conectar ao servidor de e-mail.']);
    dbg("FALHA: conexão ao SMTP ({$remote}) erro {$errno} {$errstr}");
    exit;
}

// Lê banner
$resp = smtp_read($socket);
dbg("SMTP banner: " . trim($resp));

// EHLO
$hostname = gethostname() ?: 'localhost';
$resp = smtp_cmd($socket, "EHLO {$hostname}");
dbg("EHLO resp: " . trim($resp));

// Verifica se aceita STARTTLS
$startTls = (stripos($resp, 'STARTTLS') !== false);

// Na porta 587, STARTTLS é geralmente obrigatório
// Tenta usar STARTTLS se disponível (ou força se na porta 587)
if ($startTls || $smtp_port == 587) {
    if ($startTls) {
        $resp = smtp_cmd($socket, "STARTTLS");
        dbg("STARTTLS resp: " . trim($resp));
    } else {
        // Tenta mesmo sem o servidor anunciar (alguns servidores não anunciam mas aceitam)
        $resp = smtp_cmd($socket, "STARTTLS");
        dbg("STARTTLS (forçado) resp: " . trim($resp));
    }
    
    if (stripos($resp, '220') === 0) {
        $crypto_method = STREAM_CRYPTO_METHOD_TLS_CLIENT;
        // Tenta diferentes métodos de criptografia
        if (!@stream_socket_enable_crypto($socket, true, $crypto_method)) {
            // Tenta TLSv1.2 especificamente
            $crypto_method = STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT;
            if (!@stream_socket_enable_crypto($socket, true, $crypto_method)) {
                fclose($socket);
                http_response_code(500);
                echo json_encode(['error' => 'Não foi possível iniciar conexão segura.']);
                dbg("FALHA: STARTTLS não foi possível.");
                exit;
            }
        }
        dbg("STARTTLS ativado com sucesso");
        // Reenvia EHLO depois do TLS
        $resp = smtp_cmd($socket, "EHLO {$hostname}");
        dbg("EHLO pós-TLS: " . trim($resp));
    } else {
        dbg("STARTTLS não disponível ou não necessário. Continuando...");
    }
}

// AUTH LOGIN
$resp = smtp_cmd($socket, "AUTH LOGIN");
dbg("AUTH LOGIN resp: " . trim($resp));

// Verifica resposta (334 = pedindo credenciais, 503 = já autenticado, 235 = sucesso)
$authCode = (int)substr(trim($resp), 0, 3);
if ($authCode !== 334 && $authCode !== 503 && $authCode !== 235) {
    fclose($socket);
    http_response_code(500);
    echo json_encode(['error' => 'Servidor de e-mail não aceitou autenticação. Resposta: ' . trim($resp)]);
    dbg("FALHA: AUTH LOGIN rejeitado. Código={$authCode}, Resp=" . trim($resp));
    exit;
}

// Se já autenticado (503) ou sucesso (235), pula autenticação
if ($authCode === 503 || $authCode === 235) {
    dbg("Já autenticado ou autenticação não necessária");
} else {

    // Envia usuário
    $resp = smtp_cmd($socket, base64_encode($smtp_user));
    dbg("Usuário enviado. Resp: " . trim($resp));
    $userCode = (int)substr(trim($resp), 0, 3);
    if ($userCode !== 334) {
        fclose($socket);
        http_response_code(500);
        echo json_encode(['error' => 'Usuário de e-mail rejeitado. Resposta: ' . trim($resp)]);
        dbg("FALHA: usuário rejeitado. Código={$userCode}, Resp=" . trim($resp));
        exit;
    }

    // Envia senha
    $resp = smtp_cmd($socket, base64_encode($smtp_pass));
    dbg("Senha enviada. Resp: " . trim($resp));
    $passCode = (int)substr(trim($resp), 0, 3);
    if ($passCode !== 235 && $passCode !== 250) {
        fclose($socket);
        http_response_code(500);
        echo json_encode(['error' => 'Senha de e-mail rejeitada. Resposta: ' . trim($resp)]);
        dbg("FALHA: senha rejeitada. Código={$passCode}, Resp=" . trim($resp));
        exit;
    }
    dbg("Autenticação bem-sucedida");
}

// MAIL FROM
$resp = smtp_cmd($socket, "MAIL FROM:<{$smtp_user}>");
if (stripos($resp, '250') !== 0) {
    fclose($socket);
    http_response_code(500);
    echo json_encode(['error' => 'Remetente rejeitado.']);
    dbg("FALHA: MAIL FROM rejeitado. Resp=" . trim($resp));
    exit;
}
dbg("MAIL FROM ok.");

// RCPT TO
$resp = smtp_cmd($socket, "RCPT TO:<{$destino}>");
if (stripos($resp, '250') !== 0 && stripos($resp, '251') !== 0) {
    fclose($socket);
    http_response_code(500);
    echo json_encode(['error' => 'Destinatário rejeitado.']);
    dbg("FALHA: RCPT TO rejeitado. Resp=" . trim($resp));
    exit;
}
dbg("RCPT TO ok.");

// DATA
$resp = smtp_cmd($socket, "DATA");
if (stripos($resp, '354') !== 0) {
    fclose($socket);
    http_response_code(500);
    echo json_encode(['error' => 'Servidor não aceitou o conteúdo.']);
    dbg("FALHA: DATA não aceito. Resp=" . trim($resp));
    exit;
}
dbg("DATA ok, enviando corpo.");

// Assunto
$subject = "Novo contato do site DMABE - {$companyName}";
$toLine  = "To: {$destino}\r\n";
$subjectLine = "Subject: {$subject}\r\n";

// Envia corpo e finaliza com ponto
fwrite($socket, $toLine . $subjectLine . $data_email . "\r\n.\r\n");
$resp = smtp_read($socket);

if (stripos($resp, '250') !== 0) {
    fclose($socket);
    http_response_code(500);
    echo json_encode(['error' => 'Falha ao enviar e-mail.']);
    dbg("FALHA: envio rejeitado. Resp=" . trim($resp));
    exit;
}
dbg("Envio concluído. Resp=" . trim($resp));

// QUIT
smtp_cmd($socket, "QUIT");
fclose($socket);

// Se chegou aqui, deu certo
http_response_code(200);
echo json_encode([
    'success' => true,
    'message' => 'Email enviado com sucesso!'
]);
dbg("OK: email enviado com sucesso");
exit;
?>
