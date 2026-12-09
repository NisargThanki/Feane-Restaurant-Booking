<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");
include ("connect.php");

$user_id=$_REQUEST['user_id'];
$user_name=$_REQUEST['user_name'];
$user_contact=$_REQUEST['user_contact'];
$user_state=$_REQUEST['state'];
$user_city=$_REQUEST['city'];

$ins="UPDATE Sign_up SET user_name = '$user_name',user_contact = '$user_contact',user_city='$user_city',user_state='$user_state' WHERE user_id = '$user_id'";
$ex=mysqli_query($conn,$ins);

if($ex)
{
    $res=["msg"=>"User updated-Successfull "];
    echo json_encode($res);
}
else
{
    $res=["msg"=>"Try Again"];
    echo json_encode($res);
}




?>