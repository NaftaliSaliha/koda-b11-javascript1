let phi = 0
let r = 7
let mod = 0

mod = r % 7

if (mod == 0) {
    phi = 22/7
} else {
    phi = 3.14
}

function luas(phi, r) {
    let luas = phi * r * r
    return luas
}

function keliling(phi, r) {
    let keliling = 2 * phi * r
    return keliling
}

console.log("Luas:", luas(phi, r))
console.log("Keliling:", keliling(phi, r))
