const removeFromArray = function(arr, ...vals) {
    return arr.filter(x => !vals.includes(x));
};

// Do not edit below this line
module.exports = removeFromArray;
