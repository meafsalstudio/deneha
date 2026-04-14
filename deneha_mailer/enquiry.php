<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header('Content-Type: application/json');

include 'smtp/PHPMailerAutoload.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

date_default_timezone_set('Asia/Kolkata');
$added_date = date('d-m-Y');
$added_time = date('h-i-s A');

$secret_key = '6LePs1MsAAAAAP5GNf6ER-Ax70f25qQ99YW81JUE';

$data = file_get_contents("php://input");
$contactRequest = json_decode($data, true);

$firstname = $contactRequest['firstname'];
$lastname = $contactRequest['lastname'];
$email = $contactRequest['email'];
$phone = $contactRequest['phone'];
$message = $contactRequest['message'];
$recapture_response = $contactRequest['token'];

$request = "https://www.google.com/recaptcha/api/siteverify?secret=$secret_key&response=$recapture_response";
$content = file_get_contents($request);
$json = json_decode($content);

if (isset($json->success) && $json->success === true) {
    sendmail($firstname, $lastname, $email, $phone, $message);
} else {
    echo json_encode(["success" => false, "message" => "reCAPTCHA validation failed"]);
    exit();
}

function sendmail($firstname, $lastname, $email, $phone, $message)
{
    $api_key = 're_NaggENxs_34FKPgbAEkpskF1wd7iPTpQP';

    $html_body = '
    <div style="font-family: \'Segoe UI\', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
        <div style="background-color: #18474e; color: #ffffff; padding: 20px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px;">New Enquiry from ' . $firstname . ' ' . $lastname . '</h1>
        </div>

        <div style="padding: 30px;">
            <div style="margin-bottom: 25px;">
                <label style="display: block; font-size: 12px; text-transform: uppercase; color: #888; font-weight: bold; margin-bottom: 5px;">Full Name</label>
                <div style="font-size: 16px; font-weight: 600; color: #222;">' . $firstname . ' ' . $lastname . '</div>
            </div>

            <div style="margin-bottom: 25px;">
                <label style="display: block; font-size: 12px; text-transform: uppercase; color: #888; font-weight: bold; margin-bottom: 5px;">Contact Details</label>
                <div style="font-size: 15px;">
                    <span style="display: block; margin-bottom: 3px;"><strong>Phone:</strong> ' . $phone . '</span>
                    <span style="display: block;"><strong>Email:</strong> <a href="mailto:' . $email . '" style="color: #0056b3; text-decoration: none;">' . $email . '</a></span>
                </div>
            </div>

            <div style="padding: 20px; background-color: #f9f9f9; border-left: 4px solid #0056b3; border-radius: 4px;">
                <label style="display: block; font-size: 12px; text-transform: uppercase; color: #888; font-weight: bold; margin-bottom: 10px;">Message</label>
                <div style="font-size: 15px; line-height: 1.6; white-space: pre-wrap;">' . $message . '</div>
            </div>
        </div>

        <div style="background-color: #f1f1f1; padding: 15px; text-align: center; font-size: 12px; color: #777;">
            This enquiry was sent via the website contact form. &bull; ' . date("Y") . '
        </div>
    </div>';

    $data = array(
        'from' => 'Deneha <hello@deneha.com>',
        'to' => 'hello@deneha.com',
        'subject' => 'New Enquiry from ' . $firstname . ' ' . $lastname,
        'html' => $html_body,
        'reply_to' => $email
    );

    $ch = curl_init('https://api.resend.com/emails');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, array(
        'Authorization: Bearer ' . $api_key,
        'Content-Type: application/json'
    ));
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));

    $response = curl_exec($ch);
    $http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    $result = json_decode($response, true);

    if ($http_code == 200 && isset($result['id'])) {
        echo json_encode(["success" => true, "message" => "Message Sent successfully"]);
    } else {
        $error_msg = isset($result['message']) ? $result['message'] : 'Unknown error';
        echo json_encode(["success" => false, "message" => "Error: " . $error_msg]);
    }
    exit();
}
?>