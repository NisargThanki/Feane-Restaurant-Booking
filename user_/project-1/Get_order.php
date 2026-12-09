<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");
include("connect.php");$data = json_decode(file_get_contents("php://input"));

if (isset($data->menu_book_id)) {
    $menu_id = $data->menu_book_id;

    $show = "SELECT * FROM menu WHERE menu_id = '$menu_id'"; 
    $ex = mysqli_query($conn, $show);

    $json_array = array();
    if ($ex) {
        while ($row = mysqli_fetch_assoc($ex)) {
            $json_array[] = $row;
        }
        echo json_encode($json_array);
    } else {
        $result = ["msg" => "Try Again"];
        echo json_encode($result);
    }
} else {
    $result = ["msg" => "menu_book_id not received"];
    echo json_encode($result);
}
?>