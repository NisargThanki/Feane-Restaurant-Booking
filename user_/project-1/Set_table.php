<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");
include("connect.php");
$user_id=$_REQUEST['user_id'];
$table_id=$_REQUEST['table_id'];
$table_date=$_REQUEST['table_date'];
$table_time=$_REQUEST['table_time'];

$ins ="INSERT INTO table_book(user_id,table_id,Time,Date) VALUES('$user_id','$table_id','$table_time','$table_date')";
$ex=mysqli_query($conn,$ins);

   
if($ex)
{
    $res=["msg"=>"Successfull Table booked"];
    echo json_encode($res);
}
else
{
    $res=["msg"=>"Try Again"];
    echo json_encode($res);
}

?>