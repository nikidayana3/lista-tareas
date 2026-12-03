const inputTarea = document.querySelector("#input-tarea");
const btnAgregar = document.querySelector("#btn-agregar");
const lista = document.querySelector("#lista");
const mensajeError = document.querySelector("#mensaje-error");

const total = document.querySelector("#total");
const completadas = document.querySelector("#completadas");
const pendientes = document.querySelector("#pendientes");
const barraRelleno = document.querySelector("#barra-relleno");
const porcentaje = document.querySelector("#porcentaje");
const mensajeVacio = document.querySelector("#mensaje-vacio");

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

  if (totalTareas === 0) {
    mensajeVacio.hidden = false;
  } else {
    mensajeVacio.hidden = true;
  }
}

function agregarTarea() {
  const texto = inputTarea.value.trim();

  if (texto === "") {
    mensajeError.textContent = "Escribe una tarea válida.";
    return;
  }

  mensajeError.textContent = "";

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = texto;

  const btnCompletar = document.createElement("button");
  btnCompletar.textContent = "Completar";
  btnCompletar.classList.add("btn-completar");

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";
  btnEliminar.classList.add("btn-eliminar");

  li.append(span, btnCompletar, btnEliminar);
  lista.append(li);

  inputTarea.value = "";
  actualizarProgreso();
}

btnAgregar.addEventListener("click", agregarTarea);

inputTarea.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    agregarTarea();
  }
});

lista.addEventListener("click", function (evento) {
  const boton = evento.target;
  const li = boton.closest("li");

  if (boton.classList.contains("btn-completar")) {
    li.classList.toggle("completada");

    if (li.classList.contains("completada")) {
      boton.textContent = "Desmarcar";
    } else {
      boton.textContent = "Completar";
    }

    actualizarProgreso();
  }

  if (boton.classList.contains("btn-eliminar")) {
    li.remove();
    actualizarProgreso();
  }
});

actualizarProgreso();
