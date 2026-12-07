const net = require('net');

// Crear una instancia de socket TCP
const client = new net.Socket();

// Conectar al servidor TCP
client.connect(8080, '127.0.0.1', () => {
    console.log('Conectado al servidor TCP');
    client.write('Hola, servidor!');
});

// Recibir datos del servidor
client.on('data', (data) => {
    console.log('Datos recibidos: ' + data.toString());
    client.destroy(); // Cierra el socket después de recibir respuesta
});

// Manejar el cierre de la conexión
client.on('close', () => {
    console.log('Conexión cerrada');
});

// Manejar errores
client.on('error', (err) => {
    console.error('Error en el socket:', err.message);
});
