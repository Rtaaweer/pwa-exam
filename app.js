// Se registra el Service Worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then(() => console.log('Service Worker registrado'))
        .catch(error => console.error('Error:', error));
}

const productos = [
    { nombre: 'Libreta', precio: '$23.00' },
    { nombre: 'Galletas', precio: '$15.00' },
    { nombre: 'Papitas', precio: '$18.00' }
];

// Muesntra los productos
function mostrarProductos() {
    const contenedor = document.getElementById('productos');
    const html = productos.map(producto => `
        <div class="producto">
            <h3>${producto.nombre}</h3>
            <p>${producto.precio}</p>
        </div>
    `).join('');
    contenedor.innerHTML = html;
}

window.addEventListener('load', mostrarProductos);