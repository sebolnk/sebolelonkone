<?php include 'db.php'; ?>

<?php
$name = $_POST['name'];
$total = $_POST['total'];
$payment = $_POST['payment'];

// Save order
$sql = "INSERT INTO orders (name, total, payment)
VALUES ('$name','$total','$payment')";

$conn->query($sql);
?>

<h2>🧾 Receipt</h2>

<p>Name: <?php echo $name; ?></p>
<p>Total: M<?php echo $total; ?></p>
<p>Payment: <?php echo $payment; ?></p>

<button onclick="window.print()">Download / Print Receipt</button>

<p>📧 Receipt sent to email (simulated)</p>