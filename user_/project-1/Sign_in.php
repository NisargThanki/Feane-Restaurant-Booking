<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");

include("connect.php");

$user = $_REQUEST['username'];
$pass = $_REQUEST['password'];

$stmt ="SELECT user_name,user_id,user_pass, user_status FROM Sign_up WHERE user_name = '$user' AND user_pass = '$pass'";
$result =mysqli_query($conn,$stmt);

if ($result->num_rows > 0) {
    
    $row = $result->fetch_assoc();
    if ($row['user_status'] == 'Active') {
        $res = ["msg" => "Welcome user","id"=>$row['user_id'],"user_name"=>$row['user_name']];
    } else if ($row['user_status'] == 'Deactive') {
        $res = ["msg" => "You are restricted by admin"];
    }
} else {
   
    $res = ["msg" => "Incorrect username or password"];
}

echo json_encode($res);

?>
