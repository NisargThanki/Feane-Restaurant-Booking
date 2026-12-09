<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include("connect.php");

$data = json_decode(file_get_contents("php://input")); 

$table_ids = $data->table_id; 

$json_array = array();

if (!empty($table_ids)) {
    for ($i = 0; $i < count($table_ids); $i++) {
        $table_id = $table_ids[$i];

        $show = "SELECT table_title FROM restaurant_table WHERE table_id='$table_id'";
        $ex = mysqli_query($conn, $show);

        if ($ex) {
            $row = mysqli_fetch_assoc($ex);
            $json_array[] = [
                "table_id" => $table_id,
                "table_title" => $row['table_title']
            ];
        }
    }

    echo json_encode($json_array);
} else {
    $result = ["msg" => "No table IDs provided"];
    echo json_encode($result);
}
?>
