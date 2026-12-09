<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");

include ("connect.php");

// Decode the JSON input to get the menu_id array
$obj = json_decode(file_get_contents("php://input"));

// Extract the menu_id array from the decoded JSON
$menu_ids = $obj->data;

// Check if the array is not empty
if (!empty($menu_ids)) {
    // Create a comma-separated string of menu_ids to use in the SQL query
    $menu_id_list = implode(',', array_map('intval', $menu_ids));

    // Prepare the SQL query to fetch records where menu_id matches any value in the array
    $show = "SELECT * FROM menu WHERE menu_id IN ($menu_id_list)";
    
    // Execute the query
    $ex = mysqli_query($conn, $show);

    // Check if the query execution was successful
    if($ex) {
        // Fetch all results as an associative array
        $data = mysqli_fetch_all($ex, MYSQLI_ASSOC);
        
        // Send the data back as a JSON response
        echo json_encode($data);
    } else {
        // If the query failed, return an error message
        $res = ["msg" => "Query execution failed"];
        echo json_encode($res);
    }
} else {
    // If the menu_id array is empty, return an error message
    $res = ["msg" => "No menu_id provided"];
    echo json_encode($res);
}
?>
