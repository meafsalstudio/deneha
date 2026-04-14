<?php

header("Access-Control-Allow-Origin: *"); // Allow requests from any domain
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header('Content-Type: application/json');
include 'smtp/PHPMailerAutoload.php';

header('Content-type:application/json;charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}
date_default_timezone_set('Asia/Kolkata');
$added_date = date('d-m-Y');
$added_time = date('h-i-s A');
$secret_key = '6LePs1MsAAAAAP5GNf6ER-Ax70f25qQ99YW81JUE';
$data = file_get_contents("php://input");
// Decode JSON into an associative array
$contactRequest = json_decode($data, true);
$name = $contactRequest['name'];
$service = $contactRequest['service'];
$email = $contactRequest['email'];
$phone = $contactRequest['phone'];
$message = $contactRequest['message'];
$recapture_response = $contactRequest['token'];
$request = "https://www.google.com/recaptcha/api/siteverify?secret=$secret_key&response=$recapture_response";
$content = file_get_contents($request);
$json = json_decode($content);
if ($json->success == "true") {
 
    sendmail($name, $service, $email, $phone, $message);
  
} 
else {
    echo json_encode(["success" => false, "message" => "reCAPTCHA validation failed"]);
    exit();
}

 function sendmail($name, $service, $email, $phone, $message)
{
    $api_key = 're_NaggENxs_34FKPgbAEkpskF1wd7iPTpQP';

    $html_body = '
     <div style="background-color: #f0f4f4; padding: 40px 20px; font-family: \'Helvetica Neue\', Helvetica, Arial, sans-serif;">
    <div style="max-width: 550px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.08); overflow: hidden;">
        
        <div style="background-color: #18474e; padding: 30px; text-align: center;">
            <div style="display: inline-block; background: rgba(255,255,255,0.1); border-radius: 50%; padding: 15px; margin-bottom: 15px;">
                <span style="font-size: 30px;">✉️</span>
            </div>
            <h2 style="margin: 0; color: #ffffff; font-size: 22px; font-weight: 300; letter-spacing: 1px;">Service Enquiry</h2>
            <div style="margin-top: 10px; color: #a3c1c5; font-size: 14px; text-transform: uppercase; letter-spacing: 2px;">' . $service . '</div>
        </div>

        <div style="padding: 40px;">
            
            <div style="margin-bottom: 30px;">
                <div style="font-size: 11px; font-weight: 700; color: #18474e; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 8px;">Customer Name</div>
                <div style="font-size: 18px; color: #333; font-weight: 500; padding-bottom: 10px; border-bottom: 1px solid #f0f0f0;">' . $name . '</div>
            </div>

                <div style="margin-bottom: 35px; border-top: 1px solid #edf2f7; border-bottom: 1px solid #edf2f7; padding: 25px 0;">
            <table width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                    <td width="45%" valign="top">
                        <div style="font-size: 11px; font-weight: 700; color: #18474e; text-transform: uppercase; letter-spacing: 1.2px; margin-bottom: 8px;">Phone Number</div>
                        <div style="font-size: 15px; color: #4a5568; font-family: sans-serif;">' . $phone . '</div>
                    </td>
                    
                    <td width="10%" style="border-left: 1px solid #edf2f7;">&nbsp;</td>
                    
                    <td width="45%" valign="top">
                        <div style="font-size: 11px; font-weight: 700; color: #18474e; text-transform: uppercase; letter-spacing: 1.2px; margin-bottom: 8px;">Email Address</div>
                        <div style="font-size: 15px; color: #18474e; font-weight: 500; font-family: sans-serif;">
                            <a href="mailto:' . $email . '" style="color: #18474e; text-decoration: none;">' . $email . '</a>
                        </div>
                    </td>
                </tr>
            </table>
        </div>

            <div style="background-color: #f8fafb; border-radius: 12px; padding: 25px; border: 1px solid #eef2f3;">
                <div style="font-size: 11px; font-weight: 700; color: #18474e; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 12px;">Message Details</div>
                <div style="font-size: 15px; color: #4a5568; line-height: 1.8; font-style: italic;">"' . nl2br(htmlspecialchars($message)) . '"</div>
            </div>
                <!--
            <div style="margin-top: 35px; text-align: center;">
                <a href="mailto:' . $email . '" style="background-color: #18474e; color: #ffffff; padding: 14px 30px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 14px; display: inline-block;">Reply to Enquiry</a>
            </div>
            -->
        </div>
        
        <div style="background-color: #f8fafb; padding: 20px; text-align: center; border-top: 1px solid #f0f0f0;">
            <p style="margin: 0; font-size: 11px; color: #a0aec0;">This enquiry was sent via the website contact form. &bull; ' . date("Y") . '</p>
        </div>
    </div>
</div>';

    $data = array(
        'from' => 'Deneha <hello@deneha.com>',
        'to' => 'hello@deneha.com',
        'subject' => 'Enquiry Regarding ' . $service,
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