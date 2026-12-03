const leapYears = function (year) {
    const divisibleByFour = year % 4 === 0;
    const isCentury = year % 100 === 0;
    const divisibleByFourHundred = year % 400 === 0;

    return divisibleByFour && (!isCentury || divisibleByFourHundred);
};

// Do not edit below this line
module.exports = leapYears;
