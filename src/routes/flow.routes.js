
const express = require('express');
const router  = express.Router();
const controller = require('../controllers/flow.controller');

router.get('/meters',      controller.meters);
router.get('/current-all', controller.currentAll);
router.get('/current',     controller.current);
router.get('/last',        controller.last);
router.get('/daily',       controller.daily);
router.get('/monthly',     controller.monthly);
router.get('/history',     controller.history);
router.get('/realtime',    controller.realtime);
router.get('/hourly',      controller.hourly);   

module.exports = router;