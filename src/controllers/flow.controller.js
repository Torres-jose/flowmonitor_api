const service = require('../services/flow.service');
const { getCurrentData } = require('../realtime/realtimeStore');

async function realtime(req, res) {
  res.json({ success: true, data: getCurrentData() });
}

async function meters(req, res) {
  try {
    res.json({ success: true, data: await service.getMeters() });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
}

async function currentAll(req, res) {
  try {
    res.json({ success: true, data: await service.getCurrentAll() });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
}

async function current(req, res) {
  const { serial } = req.query;
  if (!serial) return res.status(400).json({ success: false, error: "serial is required" });
  try {
    res.json({ success: true, data: await service.getCurrent(serial) });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
}

async function last(req, res) {
  const { serial, limit } = req.query;
  if (!serial) return res.status(400).json({ success: false, error: "serial is required" });
  try {
    res.json({ success: true, data: await service.getLast(serial, limit) });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
}

async function daily(req, res) {
  const { serial } = req.query;
  if (!serial) return res.status(400).json({ success: false, error: "serial is required" });
  try {
    res.json({ success: true, data: await service.getDaily(serial) });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
}

async function monthly(req, res) {
  const { serial } = req.query;
  if (!serial) return res.status(400).json({ success: false, error: "serial is required" });
  try {
    res.json({ success: true, data: await service.getMonthly(serial) });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
}

async function history(req, res) {
  const { serial, from, to } = req.query;
  if (!serial || !from || !to)
    return res.status(400).json({ success: false, error: "serial, from and to are required" });
  try {
    res.json({ success: true, data: await service.getHistory(serial, from, to) });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
}

//flujo promedio por hora de un día
async function hourly(req, res) {
  const { serial, date } = req.query;
  if (!serial || !date)
    return res.status(400).json({ success: false, error: "serial and date are required" });
  try {
    res.json({ success: true, data: await service.getHourly(serial, date) });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
}

module.exports = { current, last, meters, currentAll, daily, monthly, history, realtime, hourly };