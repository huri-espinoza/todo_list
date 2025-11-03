import tareas_totales from './tareas.js';
import listarTareas from './listarTareas.js';

let tBody = document.getElementById("tBody");
let realizadas = document.getElementById("realizadas");
let totales = document.getElementById("totales");
totales.textContent = tareas_totales.length;;
realizadas.textContent = tareas_totales.filter(t => t.realizada === true).length;
let tareas = tareas_totales;
listarTareas(tBody, tareas);

const agregar = function (){ 
    let textoNuevaTarea = document.getElementById("nuevaTarea");
    const ids = tareas.map(item => item.id);
    const maxId = Math.max(...ids);
    const tarea = {
        id: maxId + 1,
        descripcion: textoNuevaTarea.value,
        realizada: false
    };
    tareas.push(tarea);
    tBody.innerHTML = '';
    listarTareas(tBody, tareas);
    agregarEventos();
    actuarlizarTotales();
    nuevaTarea.value = '';
}

const completar = function(idTarea, checkbox) {
    let tarea = tareas.find(t => t.id === idTarea);
    tarea.realizada = checkbox.checked;
    actuarlizarTotales();
}

const eliminar = function(idTarea) {
    let nuevoListado = tareas.filter(t => t.id !== idTarea);
    tBody.innerHTML = '';
    tareas = nuevoListado;
    listarTareas(tBody, tareas);
    agregarEventos();
    actuarlizarTotales();
    
}

const actuarlizarTotales = function() {
    realizadas.textContent = tareas.filter(t => t.realizada === true).length;
    totales.textContent = tareas.length;;
}

btnAgregar.addEventListener('click', agregar);

const agregarEventos = function() {
    const tabla = document.getElementById('tBody');
    const filas = tabla.querySelectorAll('tr');
    filas.forEach((tr) => {
        const idTarea = parseInt(tr.querySelectorAll('td')[0].textContent);
        const checkbox = tr.querySelector('input[type="checkbox"]');
        const button = tr.querySelector('button');
        checkbox.addEventListener('click', (c) => completar(idTarea, c.target));
        button.addEventListener('click', (b) => eliminar(idTarea, b.target));
    });
};

agregarEventos();






