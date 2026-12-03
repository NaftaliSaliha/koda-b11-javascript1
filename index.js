let phi = 0
let r = 7
let hasil = 0

function selectPhi(phi, r) {
    let mod = r % 7

    if (mod == 0) {
        phi = 22/7
    } else {
        phi = 3.14
    }

    return phi
}

function luasKeliling(phi, r) {
    let luas = phi * r * r
    let keliling = 2 * phi * r
    return {luas, keliling}
}

function output(luas, keliling) {
    console.log("Luas:", luas)
    console.log("Keliling:", keliling)
}

phi = selectPhi(phi, r)
hasil = luasKeliling(phi, r)
output(hasil.luas, hasil.keliling)