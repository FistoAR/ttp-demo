<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Check if files were uploaded
    if (isset($_FILES) && count($_FILES) > 0) {
        // Iterate through each uploaded file
        foreach ($_FILES as $key => $file) {
            $fileName = $file['name'];
            $fileTmpName = $file['tmp_name'];

            // Move the uploaded file to a secure location (e.g., outside of the web root)
            $uploadPath = './uploads/' . $fileName;
            move_uploaded_file($fileTmpName, $uploadPath);
        }

     
        $modelInfo = isset($_POST['modelInfo']) ? $_POST['modelInfo'] : '';

        $username = isset($_POST['username']) ? $_POST['username'] : '';
        $email = isset($_POST['usermail']) ? $_POST['usermail'] : '';
        $phoneNumber = isset($_POST['userphone']) ? $_POST['userphone'] : '';

        // Send email here (example using mail function)
        $to = 'salesttpacks@gmail.com';
        $subject = 'New Texture Uploads';
        $message = 'Files have been uploaded for product : '.$modelInfo . "\n\nName: " . $username . "\nEmail: " . $email . "\nPhone Number: " . $phoneNumber;
        $headers = "From: mywebsite@example.com\r\n";
        
        // Attach the file
        //  Read the file content
        $fileContent = file_get_contents($uploadPath);

    // Check if file content is successfully read
        if ($fileContent !== false) {
            // Encode the file content
            $fileContent = chunk_split(base64_encode($fileContent));
        
            // Boundary for separating content
            $boundary = md5(uniqid(time()));
        
            // Headers
            $headers = "MIME-Version: 1.0\r\n";
            $headers .= "Content-Type: multipart/mixed; boundary=" . $boundary . "\r\n";
        
            // Message body
            $body = "--" . $boundary . "\r\n";
            $body .= "Content-Type: text/plain; charset=UTF-8\r\n";
            $body .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
            $body .= $message . "\r\n\r\n";
        
            // Attachment
            $body .= "--" . $boundary . "\r\n";
            $body .= "Content-Type: application/octet-stream; name=\"" . $fileName . "\"\r\n";
            $body .= "Content-Transfer-Encoding: base64\r\n";
            $body .= "Content-Disposition: attachment; filename=\"" . $fileName . "\"\r\n\r\n";
            $body .= $fileContent . "\r\n";
        
            $body .= "--" . $boundary . "--";
        
            // Send email and remove file
            if (mail($to, $subject, $body, $headers)) {
                echo "Email sent successfully!";
                
                // Remove the file after successful email send
                if (unlink($filePath)) {
                    echo "File removed successfully!";
                } else {
                    echo "Failed to remove file.";
                }
            } else {
                echo "Failed to send email.";
            }
        } else {
            echo "Failed to read file content.";
    }
    
    }
}
?>