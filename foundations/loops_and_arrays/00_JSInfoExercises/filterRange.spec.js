const { expect } = require("playwright/test");
const filterRange = require("./filterRange");

describe("filterRange", function () {
    test("returns the filtered values", function () {
        let arr = [5, 3, 8, 1];

        let filtered = filterRange(arr, 1, 4);

        expect(filtered).toEqual([3, 1]);
    });

    test("doesn't change the array", function () {
        let arr = [5, 3, 8, 1];

        let filtered = filterRange(arr, 1, 4);

        expect(arr).toEqual([5, 3, 8, 1]);
    });
});
