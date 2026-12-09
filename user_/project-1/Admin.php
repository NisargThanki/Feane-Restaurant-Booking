<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include("connect.php");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $user_name = $_REQUEST['user'];
    $password = $_REQUEST['pass'];

    if (!empty($user_name) && !empty($password)) {
        try {
            $dsn = 'mysql:host=localhost;dbname=project-1';
            $db_user = 'root';
            $db_pass = ''; // Your database password
            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ];

            $pdo = new PDO($dsn, $db_user, $db_pass, $options);

            $stmt = $pdo->prepare("SELECT * FROM admin_login WHERE Admin_name = :username AND Admin_pass = :password");
            $stmt->execute(['username' => $user_name, 'password' => $password]);

            if ($stmt->rowCount() > 0) {
                $res = ["msg" => "Successful"];
            } else {
                $res = ["msg" => "Try Again"];
            }
            echo json_encode($res);
        } catch (PDOException $e) {
            $res = ["msg" => "Database error: " . $e->getMessage()];
            echo json_encode($res);
        }
    } else {
        $res = ["msg" => "Invalid input"];
        echo json_encode($res);
    }
} else {
    $res = ["msg" => "Invalid request method"];
    echo json_encode($res);
}

/*
 $ins="insert into admin_login(Admin_name,Admin_pass) values('$e','$p')";
 $ex=mysqli_query($conn,$ins);


 if($ex)
 {
     $data=["msg"=>"Successfull"];
     echo json_encode($data);
 }
 else
 {
     $data=["msg"=>"Try Again"];
     echo json_encode($data);
 }
     */
?>