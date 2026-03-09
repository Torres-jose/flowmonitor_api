const express = require('express');
const cors = require('cors');
const flowRoutes = require('./routes/flow.routes');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', flowRoutes);
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: "API funcionando" });
});

module.exports = app;