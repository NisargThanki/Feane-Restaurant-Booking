<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");

include("connect.php");

$cid = $_POST['cat_id'];
$cat_name=$_REQUEST['cat_name'];
$nm = $_POST['menu_name']; 
$mid= $_REQUEST['menu_id'];
$price = $_POST['menu_price'];
$img = isset($_FILES['menu_img']['name']) ? $_FILES['menu_img']['name'] : null;
$tmp_img = isset($_FILES['menu_img']['tmp_name']) ? $_FILES['menu_img']['tmp_name'] : null;




$res = array();

if ($img && $tmp_img) {
    move_uploaded_file($tmp_img, "Upload/" . $img);
    $query = "UPDATE menu SET menu_name = '$nm',menu_price = '$price', cat_id='$cid',menu_img = '$img' WHERE menu_id = '$mid'";
} else {
    $query = "UPDATE menu SET menu_name = '$nm',cat_id='$cid',menu_price = '$price' WHERE menu_id = '$mid'";
}

$result = mysqli_query($conn, $query);

if ($result) {
    $res['status'] = 'success';
    $res['message'] = 'Menu item updated successfully';
} else {
    $res['status'] = 'error';
    $res['message'] = 'Failed to update menu item';
}

echo json_encode($res);
?>
