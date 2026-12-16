
// NEURACALC - MATHEMATICAL ENGINE
// Version 1.0

const MathSolver = {

    percentage(percent, number) {
        return (percent / 100) * number;
    },

    hcf(a, b) {
        a = Math.abs(a);
        b = Math.abs(b);

        while (b !== 0) {
            let temp = b;
            b = a % b;
            a = temp;
        }

        return a;
    },

    lcm(a, b) {
        if (a === 0 || b === 0) return 0;
        return Math.abs(a * b) / this.hcf(a, b);
    },

    linear(a, b) {
        if (a === 0) {
            return b === 0 ? "Infinite solutions" : "No solution";
        }

        return -b / a;
    },

    quadratic(a, b, c) {
        if (a === 0) {
            return {
                error: "This is not a quadratic equation."
            };
        }

        const D = b * b - 4 * a * c;

        if (D < 0) {
            return {
                discriminant: D,
                roots: "No real roots"
            };
        }

        const x1 = (-b + Math.sqrt(D)) / (2 * a);
        const x2 = (-b - Math.sqrt(D)) / (2 * a);

        return {
            discriminant: D,
            x1: x1,
            x2: x2
        };
    },

    simpleInterest(p, r, t) {
        return (p * r * t) / 100;
    },

    compoundInterest(p, r, t) {
        return p * Math.pow(1 + r / 100, t) - p;
    },

    squareRoot(n) {
        if (n < 0) return "Invalid real square root";
        return Math.sqrt(n);
    },

    explainQuadratic(a, b, c) {
        const answer = this.quadratic(a, b, c);

        if (answer.error) return answer.error;

        return {
            equation: `${a}x² + ${b}x + ${c} = 0`,
            discriminant: `D = b² - 4ac = ${answer.discriminant}`,
            solution: answer.roots || `x₁ = ${answer.x1}, x₂ = ${answer.x2}`
        };
    }
};

// Make available to the calculator interface
window.MathSolver = MathSolver;
