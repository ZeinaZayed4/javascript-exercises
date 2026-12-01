const unique = (arr) => {
    return arr.filter((n, i) => arr.indexOf(n) === i);
};

module.exports = unique;
