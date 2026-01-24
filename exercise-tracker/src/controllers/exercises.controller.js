const service = require('../services/exercises.service');


exports.addExercise = (req, res, next) => {
    try {
        const exercise = service.addExercise(req.params.id, req.body);
        res.status(201).json(exercise);
    } catch (err) {
        next(err);
    }
};