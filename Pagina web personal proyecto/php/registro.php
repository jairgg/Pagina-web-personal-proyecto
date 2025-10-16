<?php
include "./conexion.php";


$nombre = $_POST["nombre"];
$telefono = $_POST["telefono"];
$correo = $_POST["correo"];
$mensaje = $_POST["mensaje"];

$insertar = "INSERT INTO tblcontacto(nombre, telefono, correo, mensaje) VALUES
('$nombre', '$telefono', '$correo', '$mensaje')";

$resultado = mysqli_query($conexion,$insertar);

if(!$resultado){
    echo '<script>
        alert("Error de registro");
        window.history.go(-1);    
    </script>';
}else{
    echo '<script>
        alert("Registro efectuado correctamente");
        window.history.go(-1);
    </script>';
}

//Cerrar la consulta
mysqli_close($conexion);