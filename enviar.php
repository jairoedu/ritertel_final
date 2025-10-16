<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = htmlspecialchars($_POST['nombre']);
    $correo = htmlspecialchars($_POST['correo']);
    $mensaje = htmlspecialchars($_POST['mensaje']);

    $para = "irina.ritertel@gmail.com";
    $asunto = "Mensaje del formulario web - RITERTEL";
    $contenido = "Nombre: $nombre\nCorreo: $correo\n\nMensaje:\n$mensaje";

    $headers = "From: $correo\r\n";
    $headers .= "Reply-To: $correo\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

    if (mail($para, $asunto, $contenido, $headers)) {
        echo "<script>
                alert('✅ Mensaje enviado correctamente. ¡Gracias por contactarnos!');
                window.location.href='index.html';
              </script>";
    } else {
        echo "<script>
                alert('❌ Error al enviar el mensaje. Inténtalo nuevamente más tarde.');
                window.location.href='index.html';
              </script>";
    }
}
?>
