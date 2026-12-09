<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");
include ("connect.php");
$obj=json_decode(file_get_contents("php://input"));
$user_id = $obj->user; 
$newStatus = $obj->status; 

if($newStatus=="Deactive")
{
    $up = "UPDATE sign_up SET user_status = 'Active' WHERE user_id = '$user_id'";
    $ex = mysqli_query($conn, $up);

}
else
{
    $up = "UPDATE sign_up SET user_status = 'Deactive' WHERE user_id = '$user_id'";
    $ex = mysqli_query($conn, $up);
}

if ($ex) {
    $res = ["msg" => "User updated-Successful"];
    echo json_encode($res);
} else {
    $res = ["msg" => "Try Again"];
    echo json_encode($res);
}
?>

