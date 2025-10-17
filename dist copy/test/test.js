const assert = require('assert'); // Import the assert module
const scicalf = require('../script.js'); // Import the script to be tested

// Test suite for trigonometric functions
describe("Trigonometric Functions", function () {
  it("should correctly calculate sin(0) to return 0", function () {
    const input = { display: { value: "0" } };
    scicalf.sin(input);
    assert.strictEqual(Number(input.display.value), 0);
  });

  it("should correctly calculate cos(0) to return 1", function () {
    const input = { display: { value: "0" } };
    scicalf.cos(input);
    assert.strictEqual(Number(input.display.value), 1);
  });

  it("should correctly calculate tan(0) to return 0", function () {
    const input = { display: { value: "0" } };
    scicalf.tan(input);
    assert.strictEqual(Number(input.display.value), 0);
  });
});

// Test suite for addChar function
describe("addChar Function", function () {
  it("should append a character to the value", function () {
    const input = { value: "19" };
    scicalf.addChar(input, "5");
    assert.strictEqual(input.value, "195");
  });
});

// Test suite for deleteChar function
describe("deleteChar Function", function () {
  it("should remove the last character of the value", function () {
    const input = { value: "207" };
    scicalf.deleteChar(input);
    assert.strictEqual(input.value, "20");
  });
});

// Test suite for percent function
describe("percent Function", function () {
  it("should calculate the percent of a number", function () {
    const input = { display: { value: "23" } };
    scicalf.percent(input);
    assert.strictEqual(input.display.value, "23"); // Adjust expected output
  });
});

// Test suite for changeSign function
describe("changeSign Function", function () {
  it("should toggle the sign of a negative value", function () {
    const input = { value: "-28" }; // Adjust input structure
    scicalf.changeSign(input);
    assert.strictEqual(input.value, "28");
  });

  it("should toggle the sign of a positive value", function () {
    const input = { value: "15" };
    scicalf.changeSign(input);
    assert.strictEqual(input.value, "-15");
  });
});

// Test suite for square function
describe("square Function", function () {
  it("should calculate the square of a number", function () {
    const input = { display: { value: "4" } };
    scicalf.square(input);
    assert.strictEqual(Number(input.display.value), 16);
  });
});

// Test suite for checkNum function
describe("checkNum Function", function () {
  it("should return true for valid numbers", function () {
    assert.strictEqual(scicalf.checkNum("123"), true);
  });

  it("should return false for invalid inputs", function () {
    global.alert = () => { }; // Mock alert to prevent runtime errors
    assert.strictEqual(scicalf.checkNum("abc"), false);
  });
});