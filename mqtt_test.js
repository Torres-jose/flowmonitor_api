// mqtt_test.js
const mqtt = require('mqtt');
require('dotenv').config();
console.log("DEBUG:", process.env.MQTT_HOST, process.env.MQTT_PORT);

// Configuración /home/jose/Documentos/Proyecto_Backend/Backend/.env
const clientId = `test_${Math.random().toString(16).substring(2, 10)}`;
const options = {
  clientId,
  username: process.env.MQTT_USER,
  password: process.env.MQTT_PASS,
  reconnectPeriod: 5000,
};

const client = mqtt.connect(
  `mqtt://${process.env.MQTT_HOST}:${process.env.MQTT_PORT}`,
  options
);

client.on('connect', () => {
  console.log('✅ Conectado al broker MQTT');

  // Suscribirse a todos los topics de FlowmeterHRH
  client.subscribe('FlowmeterHRH/#', (err) => {
    if (err) console.error('❌ Error al suscribirse:', err.message);
    else console.log('📡 Suscrito a FlowmeterHRH/#');
  });
});

client.on('reconnect', () => {
  console.log('♻ Reconectando al broker MQTT...');
});

client.on('error', (err) => {
  console.error('❌ Error MQTT:', err.message);
});

client.on('message', (topic, message) => {
  // Imprime todo en crudo
  console.log('---------------------------------');
  console.log('Tópico:', topic);
  console.log('Mensaje:', message.toString());
});