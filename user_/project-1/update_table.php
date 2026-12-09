<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");

include("connect.php");
$table_id=$_REQUEST['table_id'];
$table_title=$_REQUEST['table_title'];
$table_capacity=$_REQUEST['table_capacity'];

$query = "UPDATE restaurant_table SET table_capacity = '$table_capacity',table_title = '$table_title' WHERE table_id = '$table_id'";

$ex=mysqli_query($conn,$query);


if ($ex) {
    $res['status'] = 'success';
    $res['message'] = 'table item updated successfully';
} else {
    $res['status'] = 'error';
    $res['message'] = 'Failed to update table item';
}

echo json_encode($res);





?>