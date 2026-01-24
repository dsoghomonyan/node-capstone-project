const service = require('../services/users.service');


exports.createUser = (req, res, next) => {
    try {
        const user = service.createUser(req.body.username);
        res.status(201).json(user);
    } catch (err) {
        next(err);
    }
};


exports.getAllUsers = (req, res) => {
    res.json(service.getAllUsers());
};


exports.getUserLogs = (req, res, next) => {
    try {
        const logs = service.getUserLogs(req.params.id, req.query);
        res.json(logs);
    } catch (err) {
        next(err);
    }
};