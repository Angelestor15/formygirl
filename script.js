// --- 1. FECHA (Cámbiala aquí) ---
const fechaInicio = new Date(2025, 5, 25, 11, 0); 

// --- 2. GENERAR EL ÁRBOL RELLENO ---
function crearArbolTupido() {
    const contenedor = document.getElementById('contenedor-hojas');
    const colores = ['#ff0a54', '#ff4d6d', '#ff758f', '#c9184a', '#ffccd5', '#d90429'];
    
    // Cantidad ALTA para que se vea muy tupido
    const cantidadCorazones = 500 ; 

    for (let i = 0; i < cantidadCorazones; i++) {
        const corazon = document.createElement('div');
        corazon.classList.add('corazon');
        
        // --- MATEMÁTICAS PARA RELLENAR EL CORAZÓN ---
        let t = Math.random() * Math.PI * 2;
        
        // ESTA LÍNEA ES LA CLAVE PARA RELLENAR EL HUECO:
        // 'r' es un número aleatorio entre 0 (centro) y 1 (borde)
        // Usamos Math.sqrt para que se distribuya uniformemente y no se amontone todo en el centro
        let r = Math.sqrt(Math.random()); 

        // Fórmula del corazón
        let x = 16 * Math.pow(Math.sin(t), 3);
        let y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));

        // Escalamos usando 'r' para rellenar el interior
        let tamanoCorazonGigante = 15; // Ajusta qué tan grande es la copa
        x = x * r * tamanoCorazonGigante;
        y = y * r * tamanoCorazonGigante;

        // Posición en pantalla (Ajustado para que quede sobre las ramas)
        let centroX = 380; 
        let centroY = 280; // Altura perfecta para las ramas

        let posX = centroX + x;
        let posY = centroY + y;

        corazon.style.left = posX + 'px';
        corazon.style.top = posY + 'px';
        
        // Estilos aleatorios
        corazon.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
        
        let tamanoHoja = 10 + Math.random() * 20; // Hojas de diferentes tamaños
        corazon.style.width = tamanoHoja + 'px';
        corazon.style.height = tamanoHoja + 'px';
        
        corazon.style.animationDelay = (2.5 + Math.random() * 3) + 's';
        
        contenedor.appendChild(corazon);
    }
}

crearArbolTupido();

// --- 3. CONTADOR ---
setTimeout(() => {
    const arbol = document.querySelector('.contenedor-arbol');
    arbol.classList.add('mover-arbol');
}, 10000); 

function actualizarContador() {
    const ahora = new Date();
    const diferencia = ahora - fechaInicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    document.getElementById('reloj').innerHTML = `
        ${dias} Días, ${horas} Horas, <br>
        ${minutos} Minutos y ${segundos} Segundos
    `;
}

setInterval(actualizarContador, 1000);
actualizarContador();