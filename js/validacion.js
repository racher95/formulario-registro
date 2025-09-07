function showAlertSuccess() {
  const alert = document.getElementById("alert-success");
  if (alert) {
    alert.classList.add("show");
    // Auto-ocultar después de 1 segundo
    setTimeout(() => {
      alert.classList.remove("show");
    }, 1000);
  }
}

function showAlertError() {
  const alert = document.getElementById("alert-danger");
  if (alert) {
    alert.classList.add("show");
    // Auto-ocultar después de 1 segundo
    setTimeout(() => {
      alert.classList.remove("show");
    }, 1000);
  }
}

// Función para limpiar alertas anteriores
function limpiarAlertas() {
  const alertSuccess = document.getElementById("alert-success");
  const alertDanger = document.getElementById("alert-danger");

  if (alertSuccess) alertSuccess.classList.remove("show");
  if (alertDanger) alertDanger.classList.remove("show");
}

// Función principal de validación
function validarFormulario() {
  // 1. Limpiar alertas anteriores
  limpiarAlertas();

  // 2. Obtener todos los valores
  const nombre = document.getElementById("nombre").value.trim();
  const apellido = document.getElementById("apellido").value.trim();
  const email = document.getElementById("email").value.trim();
  const password1 = document.getElementById("password1").value;
  const password2 = document.getElementById("password2").value;
  const terminos = document.getElementById("terminos").checked;

  // 3. Validaciones paso a paso
  // Validación 1: Campos vacíos
  if (!nombre || !apellido || !email || !password1 || !password2) {
    showAlertError();
    return; // Detiene aquí, pero el evento sigue activo para próximos intentos
  }

  // Validación 2: Contraseña mínimo 6 caracteres
  if (password1.length < 6) {
    showAlertError();
    return;
  }

  // Validación 3: Contraseñas iguales
  if (password1 !== password2) {
    showAlertError();
    return;
  }

  // Validación 4: Términos aceptados
  if (!terminos) {
    showAlertError();
    return;
  }

  // 4. Si llegamos aquí, todo está correcto
  showAlertSuccess();
}

// Configurar el evento al cargar la página
document.addEventListener("DOMContentLoaded", function () {
  const botonRegistro = document.getElementById("regBtn");
  if (botonRegistro) {
    botonRegistro.addEventListener("click", validarFormulario);
  }
});
