if (!localStorage.getItem("historial_tech")) {
  localStorage.setItem("historial_tech", JSON.stringify([]));
}

const inputbuscador = document.getElementById("input_busqueda");
const btnBuscador = document.getElementById("btn_buscar");
const btnBorrarHistorial = document.getElementById("btn_borrar_historial");

btnBuscador.addEventListener("click", (e) => {
  e.preventDefault();

  let datosHistorial = localStorage.getItem("historial_tech");
  let datosLimpiosHistorial = JSON.parse(datosHistorial);
  datosLimpiosHistorial.push(inputbuscador.value);
  let guardarDatos = JSON.stringify(datosLimpiosHistorial);
  localStorage.setItem("historial_tech", guardarDatos);
  console.log(guardarDatos);

  inputbuscador.value = "";
});

btnBorrarHistorial.addEventListener("click", () => {
  let borrarHistorialDatos = localStorage.removeItem("historial_tech");

  if (!localStorage.getItem("historial_tech")) {
    localStorage.setItem("historial_tech", JSON.stringify([]));
  }
});
