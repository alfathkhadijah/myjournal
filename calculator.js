class Calculator {
    constructor() {
        this.result = 0;
    }

    add(a, b) {
        this.result = a + b;
        return this.result;
    }

    subtract(a, b) {
        this.result = a - b;
        return this.result;
    }

    multiply(a, b) {
        this.result = a * b;
        return this.result;
    }

    divide(a, b) {
        if (b === 0) {
            throw new Error("Division by zero");
        }
        this.result = a / b;
        return this.result;
    }

    power(a, b) {
        this.result = Math.pow(a, b);
        return this.result;
    }

    sqrt(a) {
        if (a < 0) {
            throw new Error("Cannot calculate square root of negative number");
        }
        this.result = Math.sqrt(a);
        return this.result;
    }

    clear() {
        this.result = 0;
        return this.result;
    }

    getResult() {
        return this.result;
    }
}

const calc = new Calculator();

console.log("Calculator Demo:");
console.log("5 + 3 =", calc.add(5, 3));
console.log("10 - 4 =", calc.subtract(10, 4));
console.log("6 * 7 =", calc.multiply(6, 7));
console.log("20 / 4 =", calc.divide(20, 4));
console.log("2 ^ 3 =", calc.power(2, 3));
console.log("√16 =", calc.sqrt(16));

module.exports = Calculator;