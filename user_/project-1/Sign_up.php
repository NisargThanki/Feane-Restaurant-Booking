<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");
include ("connect.php");

$user=$_REQUEST['username'];
$pass=$_REQUEST['password'];
$contact=$_REQUEST['contact'];
$state=$_REQUEST['state'];
$city=$_REQUEST['city'];

$ins="INSERT INTO Sign_up(user_name,user_pass,user_contact,user_city,user_state) VALUES ('$user','$pass','$contact','$city','$state')";
$ex=mysqli_query($conn,$ins);
if($ex)
{
    $res=["msg"=>"Successfull user added"];
    echo json_encode($res);
}
else
{
    $res=["msg"=>"Try Again"];
    echo json_encode($res);
}

?>