function groupById(users) {
    return users.reduce((obj, val) => {
        obj[val.id] = val;
        return obj;
    }, {});
}

module.exports = groupById;
