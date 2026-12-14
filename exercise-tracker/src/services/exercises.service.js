const db = require('../db/database');
const { parseDate, formatDate } = require('../utils/date');
const { badRequest, notFound } = require('../utils/errors');


exports.addExercise = (userId, data) => {
    const description = typeof data.description === 'string' ? data.description.trim() : '';
    const duration = Number(data.duration);

    if (!description) throw badRequest('Description is required');
    if (!Number.isInteger(duration) || duration <= 0) throw badRequest('Duration must be a positive integer');


    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    if (!user) throw notFound('User not found');


    const date = parseDate(data.date);


    const stmt = db.prepare(`
INSERT INTO exercises (user_id, description, duration, date)
VALUES (?, ?, ?, ?)
`);


    const result = stmt.run(user.id, description, duration, date);


    return {
        userId: user.id,
        exerciseId: result.lastInsertRowid,
        description,
        duration,
        date: formatDate(date)
    };
};
