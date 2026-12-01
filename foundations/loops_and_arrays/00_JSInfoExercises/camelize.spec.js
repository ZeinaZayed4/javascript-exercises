const camelize  = require("./camelize");

describe("camelize", function () {
    test("leaves an empty line as is", function () {
        expect(camelize("")).toEqual("");
    });

    test("turns background-color into backgroundColor", function () {
        expect(camelize("background-color")).toEqual("backgroundColor");
    });

    test("turns list-style-image into listStyleImage", function () {
        expect(camelize("list-style-image")).toEqual("listStyleImage");
    });

    test("turns -webkit-transition into WebkitTransition", function () {
        expect(camelize("-webkit-transition")).toEqual("WebkitTransition");
    });
});
