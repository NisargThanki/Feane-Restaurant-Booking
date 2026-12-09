<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");

include("connect.php");

$obj = json_decode(file_get_contents("php://input"));
$user_id = $obj->use;

$check_query = "SELECT * FROM table_book WHERE user_id = '$user_id'";
$check_result = mysqli_query($conn, $check_query);

if (mysqli_num_rows($check_result) > 0) {

    $res = ["msg" => true];
} else {
    // If user_id does not exist in 
    $res = ["msg" => false];
}

echo json_encode($res);
?>
