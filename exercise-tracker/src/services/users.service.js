const db = require('../db/database');
const { parseDate, formatDate } = require('../utils/date');
const { badRequest, notFound } = require('../utils/errors');


exports.createUser = (username) => {
    username = typeof username === 'string' ? username.trim() : '';
    if (!username) throw badRequest('Username required');


    const stmt = db.prepare('INSERT INTO users (username) VALUES (?)');
    try {
        const result = stmt.run(username);
        return { id: result.lastInsertRowid, username };
    } catch (err) {
        if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') throw badRequest('Username must be unique');
        throw err;
    }
};


exports.getAllUsers = () => {
    return db.prepare('SELECT id, username FROM users').all();
};


exports.getUserLogs = (id, query) => {
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    if (!user) throw notFound('User not found');


    const conditions = ['user_id = ?'];
    const params = [user.id];

    if (query.from) {
        conditions.push('date >= ?');
        params.push(parseDate(query.from, 'from'));
    }
    if (query.to) {
        conditions.push('date <= ?');
        params.push(parseDate(query.to, 'to'));
    }

    let limit;
    if (query.limit !== undefined && query.limit !== '') {
        limit = Number(query.limit);
        if (!Number.isInteger(limit) || limit <= 0) throw badRequest('Limit must be a positive integer');
    }


    const where = conditions.join(' AND ');
    const { count } = db.prepare(`SELECT COUNT(*) AS count FROM exercises WHERE ${where}`).get(...params);

    const logs = db.prepare(`
SELECT id, description, duration, date FROM exercises
WHERE ${where}
ORDER BY date ASC, id ASC
${limit ? 'LIMIT ?' : ''}
`).all(...params, ...(limit ? [limit] : []));

    return {
        id: user.id,
        username: user.username,
        count,
        logs: logs.map(e => ({ ...e, date: formatDate(e.date) }))
    };
};
