const tareaTr = (tbody, tarea) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${tarea.id}</td>
                    <td>${tarea.descripcion}<//td>
                    <td class="text-center">
                        <input type="checkbox" ${tarea.realizada ? 'checked': ''}>
                    </td>   
                    <td class="text-center">
                        <button class="btn btn-link text-danger p-0">
                            <span class="fs-5">&times;</span>
                        </button>
                    </td>`;
    tbody.appendChild(tr);
};


export default tareaTr;
