let tareas = [];

const INPUT = document.getElementById("input");
const LISTA = document.getElementById("lista-compras");
const MENSAJE = document.getElementById("mensaje");
const CONTENEDOR_LISTA = document.getElementById('tareas-list');
const SELECT_PRIORIDAD = document.getElementById('select');
const INPUT_FECHA = document.querySelector('input[type="date"]');

function anadTareas() {
    if (!SELECT_PRIORIDAD || !INPUT_FECHA || !INPUT) {
        console.error("No se encontraron los elementos necesarios en el HTML");
        return;
    }

    let tareaNombre = INPUT.value.toUpperCase().trim();
    let prioridad = SELECT_PRIORIDAD.value;
    let fecha = INPUT_FECHA.value;

    if (tareaNombre && fecha) {
        const nuevaTarea = {
            nombre: tareaNombre,
            prioridad: prioridad,
            fecha: fecha
        };

        tareas.push(nuevaTarea);
        
        INPUT.value = ""; 
        INPUT_FECHA.value = "";
        SELECT_PRIORIDAD.selectedIndex = 0; 
        
        INPUT.focus(); 
        
        Swal.fire({
            icon: "success",
            title: "¡Añadida!",
            timer: 800,
            showConfirmButton: false
        });

    } else {
        Swal.fire({
            icon: "error",
            title: "Faltan datos",
            text: "Por favor, escribe la tarea y selecciona una fecha límite.",
        });
    }
}

function mosTareas() {
    if (!LISTA) return;
    LISTA.innerHTML = "";

    if (tareas.length === 0) {
        LISTA.innerHTML = "<li class='list-none p-2 text-gray-400 text-center w-full'>No hay tareas pendientes</li>";
        return;
    }

    tareas.forEach((tarea, index) => {
    const li = document.createElement("li");
 
    li.innerHTML = `
        <div class="flex flex-col border-b border-pink-200 py-2 text-left px-2">
            <span class="font-bold text-pink-900 text-sm sm:text-base">${index + 1}. ${tarea.nombre}</span>
            <span class="text-xs sm:text-sm text-gray-600 mt-1">
                Prioridad: <span class="italic text-pink-600 font-semibold">${tarea.prioridad}</span> | 
                Fecha: ${tarea.fecha}
            </span>
        </div>
    `;
    
    li.className = "list-none mb-2 w-full"; 
    LISTA.appendChild(li);
});
}

async function elimTareas() {
    if (tareas.length === 0) {
        Swal.fire({ icon: 'info', title: 'Nada que borrar' });
        return;
    }

    const listaTexto = tareas.map((t, i) => `${i + 1}. ${t.nombre}`).join('<br>');

    const { value: index } = await Swal.fire({
        title: '¿Qué tarea deseas borrar?',
        html: `<div style="text-align: left; background: #fdf2f8; padding: 12px; border-radius: 8px; max-height: 200px; overflow-y: auto;">${listaTexto}</div>`,
        input: 'number',
        inputPlaceholder: 'Número de tarea',
        showCancelButton: true,
        confirmButtonText: 'Borrar',
        confirmButtonColor: '#a3004c',
        inputValidator: (value) => {
            if (!value || value < 1 || value > tareas.length) {
                return '¡Número no válido!';
            }
        }
    });

    if (index) {
        tareas.splice(parseInt(index) - 1, 1);
        mosTareas(); // Мгновенно обновляем список в облаке
        Swal.fire({ icon: 'success', title: 'Borrada', timer: 800, showConfirmButton: false });
    }
}

async function salDeApp() {
    const resultado = await Swal.fire({
        title: '¿Seguro que deseas salir?',
        text: "Se cerrará la aplicación",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#a3004c',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Sí, salir',
        cancelButtonText: 'Cancelar'
    });

    if (resultado.isConfirmed) {
        document.body.innerHTML = '';
        document.body.className = "min-h-screen flex items-center justify-center p-4";
        document.body.style.background = "linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)"; 

        const graciasContenedor = document.createElement('div');
       
        graciasContenedor.className = "text-5xl sm:text-7xl text-pink-800 font-bold text-center p-10 bg-white border-4 border-pink-500 rounded-3xl shadow-2xl tracking-wide transform scale-100 transition-transform duration-500";
        graciasContenedor.textContent = "¡Gracias!";

        document.body.appendChild(graciasContenedor);
    }
}