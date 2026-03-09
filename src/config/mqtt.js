const mqtt = require('mqtt');
const path = require('path');
const { setCurrentData } = require('../realtime/realtimeStore');

require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const client = mqtt.connect(
  `mqtt://${process.env.MQTT_HOST}:${process.env.MQTT_PORT}`,
  {
    username: process.env.MQTT_USER,
    password: process.env.MQTT_PASS,
    reconnectPeriod: 5000,
  }
);

const topic = process.env.MQTT_TOPIC || 'FlowmeterHRH/#';

const latestData = {};

function initMqtt(io) {

  client.on('connect', () => {
    console.log('MQTT conectado');
    client.subscribe(topic);
  });

  client.on('message', (topic, message) => {

    const raw = message.toString();
   // console.log("MQTT RAW:", topic, raw);

    const parts = topic.split('/');
    const variable = parts[1]; // FlowRateOXI1

    // Detectar ONLINE/OFFLINE
    if (raw === "ONLINE" || raw === "OFFLINE") {

      const serial = variable.replace("STATUS", "");

      io.emit("device-status", {
        SerialNumber: serial,
        status: raw,
        timestamp: new Date().toISOString()
      });

      return;
    }

    // Detectar variables
    const match = variable.match(/(FlowRate|TotalFlow|Temperature)(OXI\d+)/);
    if (!match) return;

    const field = match[1];
    const serial = match[2];

    if (!latestData[serial]) {
      latestData[serial] = {
        SerialNumber: serial,
        FlowRate: 0,
        TotalFlow: 0,
        Temperature: 0,
        RegisterDate: new Date().toISOString(),
      };
    }

    latestData[serial][field] = parseFloat(raw) || 0;
    latestData[serial].RegisterDate = new Date().toISOString();

    // Guardar copia global
    setCurrentData(Object.values(latestData));

    // Emitir objeto completo reconstruido
    io.emit("realtime", Object.values(latestData));
  });
}

module.exports = { initMqtt };