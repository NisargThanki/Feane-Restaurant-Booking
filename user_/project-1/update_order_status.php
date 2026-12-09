<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");
include ("connect.php");
$obj=json_decode(file_get_contents("php://input"));
$user_id = $obj->user_id; 
$menu_status = $obj->menu_status; 

if($menu_status=="Pending")
{
    $up = "UPDATE user_order SET order_status = 'Completed' WHERE user_id = '$user_id'";
    $ex = mysqli_query($conn, $up);

}

if ($ex) {
    $res = ["msg" => " updated-Successful"];
    echo json_encode($res);
} else {
    $res = ["msg" => "Try Again"];
    echo json_encode($res);
}
?>

