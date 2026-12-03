const inputTarea = document.querySelector("#input-tarea");
const btnAgregar = document.querySelector("#btn-agregar");
const lista = document.querySelector("#lista");
const mensajeError = document.querySelector("#mensaje-error");

const total = document.querySelector("#total");
const completadas = document.querySelector("#completadas");
const pendientes = document.querySelector("#pendientes");
const barraRelleno = document.querySelector("#barra-relleno");
const porcentaje = document.querySelector("#porcentaje");

function actualizarProgreso() {
  const totalTareas = lista.querySelectorAll("li").length;
  const tareasCompletadas = lista.querySelectorAll("li.completada").length;
  const tareasPendientes = totalTareas - tareasCompletadas;

  let porcentajeCompletado = 0;
  if (totalTareas > 0) {
    porcentajeCompletado = Math.round((tareasCompletadas / totalTareas) * 100);
  }

  total.textContent = totalTareas;
  completadas.textContent = tareasCompletadas;
  pendientes.textContent = tareasPendientes;
  barraRelleno.style.width = porcentajeCompletado + "%";
  porcentaje.textContent = porcentajeCompletado + " % completado";
}

actualizarProgreso();
