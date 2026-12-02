let phi = 0
let r = 7
let luas = 0
let keliling = 0
let mod = 0

mod = r % 7

if (mod == 0) {
    phi = 22/7
} else {
    phi = 3.14
}

luas = phi * r * r
keliling = 2 * phi * r

console.log("Luas: ", luas)
console.log("Keliling: ", keliling)