const { pool } = require('../config/database');

async function getMeters() {
  const [rows] = await pool.query(`
    SELECT DISTINCT SerialNumber, Sitio
    FROM flowmeter_kurz
    ORDER BY SerialNumber
  `);
  return rows;
}

async function getCurrentAll() {
  const [rows] = await pool.query(`
    SELECT t.*
    FROM flowmeter_kurz t
    INNER JOIN (
      SELECT SerialNumber, MAX(RegisterDate) AS maxDate
      FROM flowmeter_kurz
      GROUP BY SerialNumber
    ) latest
    ON t.SerialNumber = latest.SerialNumber
    AND t.RegisterDate = latest.maxDate
  `);
  return rows;
}

async function getCurrent(serial) {
  const [rows] = await pool.query(`
    SELECT *
    FROM flowmeter_kurz
    WHERE SerialNumber = ?
    ORDER BY RegisterDate DESC
    LIMIT 1
  `, [serial]);
  return rows[0];
}

async function getLast(serial, limit = 50) {
  const [rows] = await pool.query(`
    SELECT id, SerialNumber, FlowRate, Velocity, Temperature, TotalFlowDecimal, RegisterDate
    FROM flowmeter_kurz
    WHERE SerialNumber = ?
    ORDER BY RegisterDate DESC
    LIMIT ?
  `, [serial, Number(limit)]);
  return rows;
}

async function getDaily(serial) {
  const [rows] = await pool.query(`
    SELECT
      DATE(RegisterDate)                                           AS date,
      MAX(TotalFlowDecimal) - MIN(TotalFlowDecimal)               AS consumption,
      AVG(FlowRate)                                               AS avg_flow,
      MAX(FlowRate)                                               AS max_flow,
      COUNT(*)                                                    AS readings
    FROM flowmeter_kurz
    WHERE SerialNumber = ?
    GROUP BY DATE(RegisterDate)
    ORDER BY date DESC
  `, [serial]);
  return rows;
}

async function getMonthly(serial) {
  const [rows] = await pool.query(`
    SELECT
      DATE_FORMAT(RegisterDate, '%Y-%m')                          AS month,
      MAX(TotalFlowDecimal) - MIN(TotalFlowDecimal)               AS consumption,
      AVG(FlowRate)                                               AS avg_flow,
      MAX(FlowRate)                                               AS max_flow,
      COUNT(*)                                                    AS readings
    FROM flowmeter_kurz
    WHERE SerialNumber = ?
    GROUP BY month
    ORDER BY month DESC
  `, [serial]);
  return rows;
}

async function getHistory(serial, from, to) {
  const [rows] = await pool.query(`
    SELECT id, FlowRate, Velocity, Temperature, TotalFlowDecimal, RegisterDate
    FROM flowmeter_kurz
    WHERE SerialNumber = ?
      AND DATE(RegisterDate) BETWEEN ? AND ?
    ORDER BY RegisterDate ASC
  `, [serial, from, to]);
  return rows;
}

async function getHourly(serial, date) {
  const [rows] = await pool.query(`
    SELECT
      HOUR(RegisterDate)  AS hour,
      AVG(FlowRate)       AS avg_flow,
      MAX(FlowRate)       AS max_flow,
      MIN(FlowRate)       AS min_flow,
      COUNT(*)            AS readings
    FROM flowmeter_kurz
    WHERE SerialNumber = ?
      AND DATE(RegisterDate) = ?
    GROUP BY HOUR(RegisterDate)
    ORDER BY hour ASC
  `, [serial, date]);
  return rows;
}

module.exports = {
  getCurrent,
  getLast,
  getMeters,
  getCurrentAll,
  getDaily,
  getMonthly,
  getHistory,
  getHourly,     
};