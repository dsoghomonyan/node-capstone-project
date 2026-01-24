const express = require('express');
const controller = require('../controllers/users.controller');


const router = express.Router();


router.post('/', controller.createUser);
router.get('/', controller.getAllUsers);
router.get('/:id/logs', controller.getUserLogs);


module.exports = router;