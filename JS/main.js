/*
Este fue mi intento en clase, pero no me funcionó como se esperaba.  
Lo único que se mostraba en la página era la estructura del arreglo y el tipo de contenido
que tiene el JSON ([object Object, object Object, object Object]).  
No tenía idea de cómo mostrar siquiera la conversión en el HTML desde el script de JS, así
que opté por consultar la IA para ayudarme a resolver el ejercicio, aún así no encuentro
hacer que funcione correctamente.

<script>
      async function getMonedas() {
        let promesa = new Promise(function (resolve) {
          let req = new XMLHttpRequest();
          req.open("GET", "http://18.222.133.113/ejercicio16/index.php");
          req.onload = function () {
            if (req.status == 200) {
              resolve(JSON.parse(req.responseText));
            } else {
              resolve("Archivo no encontrado");
            }
          };
          req.send();
        });
        document.getElementById("monedas").innerHTML = await promesa;
      }
      getMonedas();
</script>
*/

// Objeto global que almacenará las tasas de conversión obtenidas del servidor.
// Ejemplo: { dolar: 18.72, euro: 21.47, yen: 0.13 }
let tasas = [];

// Función asíncrona que obtiene las tasas de cambio desde el servidor.
async function getMonedas() {
  let promesa = new Promise((resolve, reject) => {
    let req = new XMLHttpRequest();
    req.open("GET", "http://18.222.133.113/ejercicio16/index.php");
    req.onload = function () {
      if (req.status === 200) {
        resolve(JSON.parse(req.responseText)); // convierte el texto en JSON
      } else {
        reject("No se pudo obtener el archivo");
      }
    };
    req.onerror = () => reject("Error de conexión con el servidor");
    req.send();
  });
}

// Función que realiza la conversión de pesos a la moneda seleccionada por el usuario.
async function convertirMoneda(event) {
  event.preventDefault(); // Evita que el formulario recargue la página.

  const cantidad = parseFloat(document.getElementById("cantidad").value);

  // Determina qué moneda fue seleccionada (dólar, euro o yen).
  const monedaSeleccionada = document.querySelector(
    'input[name="moneda"]:checked'
  ).value;

  // Valida que la cantidad sea numérica y mayor que cero.
  if (isNaN(cantidad) || cantidad <= 0) {
    document.getElementById("resultado").innerHTML =
      "<p style='color:red;'>Ingresa una cantidad válida.</p>";
    return;
  }
  
  // Se busca la tasa de cambio correspondiente a la moneda seleccionada.
  const objetoMoneda = tasas.find((t) => t.moneda === monedaSeleccionada);
  if (!objetoMoneda) {
    document.getElementById("resultado").innerHTML =
      "<p style='color:red;'>Moneda no encontrada.</p>";
    return;
  }

  // Se realiza la conversión de pesos a la moneda seleccionada.
  const resultado = cantidad / parseFloat(objetoMoneda.value);

  document.getElementById("resultado").innerHTML = `
    <p>${cantidad.toFixed(2)} pesos = ${resultado.toFixed(
    4
  )} ${monedaSeleccionada}</p>`;
}

// Al cargar completamente el contenido del DOM:
// 1. Se obtienen las tasas de cambio desde el recurso remoto.
// 2. Se agrega el evento "submit" al formulario para ejecutar la conversión.
document.addEventListener("DOMContentLoaded", async () => {
  await getMonedas();
  document
    .getElementById("form-conversion")
    .addEventListener("submit", convertirMoneda);
});
