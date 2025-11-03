import tareaTr from './tarea.js'

const listarTareas = (tbody, listado) => {
    listado.forEach(tarea => {
        tareaTr(tbody, tarea);
    });
};

export default listarTareas;