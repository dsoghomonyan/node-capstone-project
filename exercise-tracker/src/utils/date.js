exports.parseDate = (date) => {
    if (!date) return new Date().toISOString();
    const parsed = new Date(date);
    if (isNaN(parsed)) throw { status: 400, message: 'Invalid date format' };
    return parsed.toISOString();
};