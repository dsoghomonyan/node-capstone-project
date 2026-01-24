const db = require('../db/database');
const { parseDate } = require('../utils/date');


exports.addExercise = (userId, data) => {
    const { description, duration, date } = data;


    if (!description || !duration) throw { status: 400, message: 'Missing fields' };


    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    if (!user) throw { status: 404, message: 'User not found' };


    const parsedDate = parseDate(date);


    const stmt = db.prepare(`
INSERT INTO exercises (user_id, description, duration, date)
VALUES (?, ?, ?, ?)
`);


    const result = stmt.run(userId, description, duration, parsedDate);


    return {
        userId: user.id,
        exerciseId: result.lastInsertRowid,
        description,
        duration: Number(duration),
        date: new Date(parsedDate).toDateString()
    };
};