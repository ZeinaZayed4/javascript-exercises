const palindromes = function (str) {
    str = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    const strRev = str.split("").reverse().join("");

    return str === strRev;
};

// Do not edit below this line
module.exports = palindromes;
