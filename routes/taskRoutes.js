const express = require('express');
const{getTasks, createTask, deleteTask} = require('../controllers/taskControllers');
const router = express.Router();

router.get('/', getTasks);
router.post('/',createTask);
router.delete('/',deleteTask);

module.exports = router;