<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");
include ("connect.php");
$obj=json_decode(file_get_contents("php://input"));
$booking_id = $obj->id; 
$newStatus = $obj->status; 
$table=$obj->table;
if($newStatus=="booked")
{
    $up = "UPDATE table_book SET table_status = 'unbooked' WHERE booking_id = '$booking_id'";
    $ex = mysqli_query($conn, $up);
    $table = "UPDATE restaurant_table SET table_status = 'Available' WHERE table_id = '$table'";   
    $ex1 = mysqli_query($conn, $table);

}
else
{
    $up = "UPDATE table_book SET table_status = 'booked' WHERE booking_id = '$booking_id'";
    $table = "UPDATE restaurant_table SET table_status = 'booked' WHERE table_id = '$table'";   
    $ex = mysqli_query($conn, $up);
    $ex1 = mysqli_query($conn, $table);
}

if ($ex) {
    $res = ["msg" => "User updated-Successful"];
    echo json_encode($res);
} else {
    $res = ["msg" => "Try Again"];
    echo json_encode($res);
}

?>