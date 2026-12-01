const filterRangeInPlace = require("./filterRangeInPlace");

describe("filterRangeInPlace", function () {
    test("returns the filtered values", function () {
        let arr = [5, 3, 8, 1];

        filterRangeInPlace(arr, 2, 5);

        expect(arr).toEqual([5, 3]);
    });

    it("doesn't return anything", function () {
        expect(filterRangeInPlace([1, 2, 3], 1, 4)).toBeUndefined();
    });
});
