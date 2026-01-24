const express = require('express');
const controller = require('../controllers/exercises.controller');


const router = express.Router();


router.post('/:id/exercises', controller.addExercise);


module.exports = router;