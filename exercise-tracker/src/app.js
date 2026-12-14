const express = require('express');
const path = require('path');

const usersRoutes = require('./routes/users.routes');
const exercisesRoutes = require('./routes/exercises.routes');

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.use('/api/users', usersRoutes);
app.use('/api/users', exercisesRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
});

app.use((err, req, res, next) => {
    const status = err.status || 500;
    if (status >= 500) console.error(err);
    res.status(status).json({ error: status >= 500 ? 'Internal server error' : err.message });
});

module.exports = app;
