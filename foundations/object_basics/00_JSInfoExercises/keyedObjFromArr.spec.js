const groupById = require("./keyedObjFromArr");

describe("groupById", function () {
    test("creates an object grouped by id", function () {
        let users = [
            { id: "john", name: "John Smith", age: 20 },
            { id: "ann", name: "Ann Smith", age: 24 },
            { id: "pete", name: "Pete Peterson", age: 31 },
        ];

        expect(groupById(users)).toEqual({
            john: { id: "john", name: "John Smith", age: 20 },
            ann: { id: "ann", name: "Ann Smith", age: 24 },
            pete: { id: "pete", name: "Pete Peterson", age: 31 },
        });
    });

    test("works with an empty array", function () {
        let users = [];
        expect(groupById(users)).toEqual({});
    });
});
