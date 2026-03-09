require('dotenv').config();

const app = require('./app');
const { testConnection } = require('./config/database');
const http = require('http');
const { Server } = require('socket.io');
const { initMqtt } = require('./config/mqtt');
const { getCurrentData } = require('./realtime/realtimeStore');

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
  transports: ['websocket'],
});


initMqtt(io);

// Manejo de conexión WebSocket
io.on('connection', (socket) => {
  console.log('Cliente conectado al MQTT:', socket.id);

  // Enviar datos actuales al conectarse
  const current = getCurrentData();

  if (current && current.length > 0) {
    socket.emit("realtime", current);
  }

  socket.on('disconnect', () => {
    console.log('Cliente desconectado a MQTT:', socket.id);
  });
});

server.listen(PORT, async () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  await testConnection();
});