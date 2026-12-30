const fibonacci = function (num) {
    if (typeof num !== "number" || !Number.isInteger(num) || num <= 0) {
        return "OOPS";
    }

    let prev = 1;
    let curr = 0;

    for (let i = 2; i <= num; i++) {
        const next = prev + curr;
        curr = prev;
        prev = next;
    }

    return prev;
};

// Do not edit below this line
module.exports = fibonacci;
