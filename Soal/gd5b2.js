class KalkulatorC {
    max2(a, b) {
        return Math.max(a, b);
    }

    max3(a, b, c) {
        return Math.max(a, b, c);
    }

    max4(a, b, c, d) {
        return Math.max(a, b, c, d);
    }

    
    min2(a, b) {
        return Math.min(a, b);
    }

    min3(a, b, c) {
        return Math.min(a, b, c);
    }

    min4(a, b, c, d) {
        return Math.min(a, b, c, d);
    }

    
    cariMaxOverload(...args) {
        if (args.length === 2) {
            return this.max2(...args);
        } else if (args.length === 3) {
            return this.max3(...args);
        } else if (args.length === 4) {
            return this.max4(...args);
        } else {
            throw new Error(
                "Jumlah parameter harus 2, 3, atau 4."
            );
        }
    }

    
    cariMinOverload(...args) {
        if (args.length === 2) {
            return this.min2(...args);
        } else if (args.length === 3) {
            return this.min3(...args);
        } else if (args.length === 4) {
            return this.min4(...args);
        } else {
            throw new Error(
                "Jumlah parameter harus 2, 3, atau 4."
            );
        }
    }
}

const kalkulator = new KalkulatorC();

console.log("=== Demo KalkulatorC ===");

console.log(
    "Max (2 angka: 5, 9) =",
    kalkulator.cariMaxOverload(5, 9)
);

console.log(
    "Max (3 angka: 5, 9, 2) =",
    kalkulator.cariMaxOverload(5, 9, 2)
);

console.log(
    "Max (4 angka: 5, 9, 2, 7) =",
    kalkulator.cariMaxOverload(5, 9, 2, 7)
);

console.log(
    "Min (2 angka: 5, 9) =",
    kalkulator.cariMinOverload(5, 9)
);

console.log(
    "Min (3 angka: 5, 9, 2) =",
    kalkulator.cariMinOverload(5, 9, 2)
);

console.log(
    "Min (4 angka: 5, 9, 2, 7) =",
    kalkulator.cariMinOverload(5, 9, 2, 7)
);