<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");
include ("connect.php");
$obj=json_decode(file_get_contents("php://input"));

$user_id=$obj->did;
$del="DELETE FROM Sign_up Where user_id='$user_id'";
$ex=mysqli_query($conn,$del);

if($ex)
{
    $res=["msg"=>"user delete Successfull "];
    echo json_encode($res);
}
else
{
    $res=["msg"=>"Try Again"];
    echo json_encode($res);
}

?>