<?php
// Receives the enquiry form and emails it to David, with any photos attached.
// Runs on the IONOS web space. IONOS only sends mail whose From address is on
// the contract's own domain, so the customer's address goes in Reply-To.
declare(strict_types=1);

const TO = 'david@dwpolishers.co.uk';
const FROM = 'david@dwpolishers.co.uk';
const MAX_PHOTOS = 5;
const MAX_BYTES = 12 * 1024 * 1024; // all photos together
const TYPES = [
    'image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp',
    'image/heic' => 'heic', 'image/heif' => 'heif',
];

function finish(int $code, string $message): never
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode(['message' => $message]);
    exit;
}

/** One line of text: no line breaks, so nothing can be added to the headers. */
function line(string $key, int $max): string
{
    $value = $_POST[$key] ?? '';
    return is_string($value) ? substr(trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value)), 0, $max) : '';
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    finish(405, 'Use the form on the contact page.');
}
$origin = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
if ($origin && strcasecmp($origin, explode(':', $_SERVER['HTTP_HOST'])[0]) !== 0) {
    finish(403, 'Use the form on the contact page.');
}
// People never see this field. Programs that fill in every box do.
if (line('website', 200) !== '') {
    finish(200, 'Sent.');
}

$name = line('name', 200);
$reply = line('reply', 200);
$town = line('town', 200);
$job = line('job', 100);
$message = is_string($_POST['message'] ?? null) ? substr(trim($_POST['message']), 0, 10000) : '';
if ($name === '' || $reply === '' || $message === '') {
    finish(422, 'Please fill in your name, how to reach you and what needs doing.');
}

$photos = [];
$bytes = 0;
$upload = $_FILES['photos'] ?? null;
if ($upload && is_array($upload['error'])) {
    foreach ($upload['error'] as $i => $error) {
        if ($error === UPLOAD_ERR_NO_FILE) {
            continue;
        }
        $bytes += $upload['size'][$i];
        if ($error !== UPLOAD_ERR_OK || $bytes > MAX_BYTES || count($photos) >= MAX_PHOTOS) {
            finish(413, 'Those photos are too large, or there are too many.');
        }
        $type = (new finfo(FILEINFO_MIME_TYPE))->file($upload['tmp_name'][$i]);
        if (!isset(TYPES[$type])) {
            finish(415, 'Only photos can be attached.');
        }
        $photos[] = [$type, 'photo-' . (count($photos) + 1) . '.' . TYPES[$type], $upload['tmp_name'][$i]];
    }
}

$text = "$message\n\nName: $name\nReply to: $reply\nTown or postcode: " . ($town ?: 'not given')
    . "\nAbout: $job\nPhotos: " . count($photos) . "\n\nSent from the form on the website.";

$boundary = 'b' . bin2hex(random_bytes(16));
$part = fn(string $headers, string $data): string =>
    "--$boundary\r\n$headers\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($data)) . "\r\n";

$body = $part('Content-Type: text/plain; charset=utf-8', $text);
foreach ($photos as [$type, $file, $path]) {
    $body .= $part("Content-Type: $type; name=\"$file\"\r\nContent-Disposition: attachment; filename=\"$file\"", file_get_contents($path));
}
$body .= "--$boundary--\r\n";

$headers = [
    'From' => 'Website enquiry <' . FROM . '>',
    'MIME-Version' => '1.0',
    'Content-Type' => "multipart/mixed; boundary=\"$boundary\"",
];
if (filter_var($reply, FILTER_VALIDATE_EMAIL)) {
    $headers['Reply-To'] = $reply;
}
$subject = '=?UTF-8?B?' . base64_encode('Website enquiry: ' . (preg_match('/^[A-Za-z ]{1,30}$/', $job) ? $job : 'other')) . '?=';

if (!mail(TO, $subject, $body, $headers)) {
    finish(500, 'The enquiry could not be sent.');
}
finish(200, 'Sent.');
