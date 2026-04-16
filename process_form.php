<?php
if ($_SERVER["REQUEST_METHOD"] == "GET") {
    // Retrieve form data from URL parameters
    $name = $_GET["name"];
    $email = $_GET["email"];
    $phone = $_GET["phone"];

//     // Validate and sanitize data as needed

// $servername = "localhost"; // Change this to your MySQL server address
// $username = "terratechpacks_terratechpacks"; // Change this to your MySQL username
// $password = "terratechpacksadmin"; // Change this to your MySQL password
// $database = "terratechpacks_CDATA"; // Change this to the name of your MySQL database

// // Create connection
// $conn = mysqli_connect($servername, $username, $password, $database);

//     // Process form data and save to the database
//     // $conn = mysqli_connect("localhost", "terratechpacks_terratechpacks", "terratechpacksadmin", "terratechpacks_CDATA");

//     // Check connection
//     if (!$conn) {
//         die("Connection failed: " . mysqli_connect_error());
//     }

//     // Use prepared statements to prevent SQL injection
//     $stmt = $conn->prepare("INSERT INTO CDATA (name, email, phone) VALUES (?, ?, ?)");
//     $stmt->bind_param("sss", $name, $email, $phone);

//     // Execute the statement
//     if ($stmt->execute()) {
        $to = "salesttpacks@gmail.com";
        $subject = "Customer Details - New";
        $message = "Name: $name\nEmail: $email\nMobile Number: $phone";

        $headers = "From: $email\r\n";
        $headers .= "Reply-To: $email\r\n";
        $headers .= "Content-Type: text/html; charset=UTF-8\r\n";

        $mailResult = mail($to, $subject, $message, $headers);

        if ($mailResult) {
            echo "Thank You..";
            echo "Email sent successfully.";
        } else {
            echo "Error sending email.";
            echo "$name.\n$emai.\n$phone";
        }
    } else {
        echo "Error: " . $stmt->error;
    }

    // Close the statement and connection
    $stmt->close();
    mysqli_close($conn);
// }
?>
<script>
    // Close the pop-up window after 2 seconds
    setTimeout(function () {
        window.close();
    }, 1000);
</script>