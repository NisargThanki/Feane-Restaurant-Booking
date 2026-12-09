<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");
include("connect.php");
$data = json_decode(file_get_contents("php://input"));  // Decode the JSON data into an array

$menu_ids = $data->menu_id; 
$table_ids = $data->table_id;
$user_id = $data->user_id;
$order_status = $data->status;
$menu_quantity = $data->quantities;
$total=$data->total;

$ins = "INSERT INTO user_order(user_id, menu_book_id,  table_id,order_status,menu_quantity,total)  
        VALUES ('$user_id', '$menu_ids', '$table_ids', '$order_status','$menu_quantity','$total')";

$ex = mysqli_query($conn, $ins);

if ($ex) {
    $res = ["msg" => "Successfully added user order"];
    echo json_encode($res);
} else {
    $res = ["msg" => mysqli_error($conn)];
    echo json_encode($res);
}
?>