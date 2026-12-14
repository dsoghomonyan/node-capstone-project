const { badRequest } = require('./errors');

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

// Normalizes a yyyy-mm-dd string (or today when empty) to yyyy-mm-dd,
// so dates can be stored and compared as plain strings.
exports.parseDate = (date, field = 'date') => {
    if (date === undefined || date === '') {
        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');
        return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    }

    const match = DATE_RE.exec(String(date));
    if (match) {
        const [, y, m, d] = match.map(Number);
        const parsed = new Date(Date.UTC(y, m - 1, d));
        if (parsed.getUTCFullYear() === y && parsed.getUTCMonth() === m - 1 && parsed.getUTCDate() === d) {
            return match[0];
        }
    }
    throw badRequest(`Invalid ${field}, expected yyyy-mm-dd`);
};

// Formats a stored yyyy-mm-dd date as e.g. "Mon Jan 15 2024" without timezone shifts.
exports.formatDate = (date) => {
    const [y, m, d] = date.split('-').map(Number);
    return new Date(y, m - 1, d).toDateString();
};
