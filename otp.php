<?php

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $otp =  $_POST['otp'] ;
    $emailId =  $_POST['email2'];

   
        $to1 = $emailId;
        $subject1 = 'OTP from Terra Tech Packs';
        $body1 = 'Your One-Time Password for account verification is: ' . $otp . '.'; 

        $body1 .= "\nPlease do not share this code with anyone";
        $headers1 = "From: terratechpacks@gmail.com\r\n";

        if (mail($to1, $subject1, $body1, $headers1)){
            echo "Email Send Successfully.";
        }
    
}