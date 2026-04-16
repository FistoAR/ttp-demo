<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get form data
    $name = $_POST["name"];
    $email = $_POST["email"];
    $phoneNumber = $_POST["phoneNumber"];
    $subject = "New Contact Enquiry";
    $message = $_POST["message"];

    // Set recipient email address
    $to = "terratechpacks@gmail.com";

    // Set email headers
    $headers = "From: $name <$email>\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8\r\n";

    // Compose email message
    $email_message = "
    <html>

    <body>
        <p><strong>Name:</strong> $name</p>
        <p><strong>Email:</strong> $email</p>
        <p><strong>Phone Number:</strong> $phoneNumber</p>
        <p><strong>Message:</strong><br>$message</p>
    </body>
    </html>
    ";

    // Send email
    $success = mail($to, $subject, $email_message, $headers);

    // Check if the email was sent successfully
    if ($success) {
        echo "Thank you for your message. We will get back to you soon!";
        echo '<script>setTimeout(() => {window.opener.clearFormFields(); window.close();}, 2000);</script>';
    } else {
        echo "Oops! Something went wrong and we couldn't send your message.";
        echo '<script>setTimeout(() => {window.opener.clearFormFields(); window.close();}, 2000);</script>';
    }
} else {
    // If the form was not submitted, redirect to the form page
    header("Location: index.html");
    exit();
}
?>
