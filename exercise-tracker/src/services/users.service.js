const db = require('../db/database');
const { parseDate } = require('../utils/date');


exports.createUser = (username) => {
    if (!username) throw { status: 400, message: 'Username required' };


    const stmt = db.prepare('INSERT INTO users (username) VALUES (?)');
    try {
        const result = stmt.run(username);
        return { id: result.lastInsertRowid, username };
    } catch {
        throw { status: 400, message: 'Username must be unique' };
    }
};


exports.getAllUsers = () => {
    return db.prepare('SELECT id, username FROM users').all();
};


exports.getUserLogs = (id, query) => {
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    if (!user) throw { status: 404, message: 'User not found' };


    let logs = db.prepare('SELECT id, description, duration, date FROM exercises WHERE user_id = ?').all(id);


    const count = logs.length;


    if (query.from) logs = logs.filter(e => e.date >= query.from);
    if (query.to) logs = logs.filter(e => e.date <= query.to);
    if (query.limit) logs = logs.slice(0, Number(query.limit));

    return {
        id: user.id,
        username: user.username,
        count,
        logs: logs.map(e => ({ ...e, date: new Date(e.date).toDateString() }))
    };
};