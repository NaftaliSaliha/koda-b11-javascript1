let phi = 0
let r = 7
let result = 0

function selectPhi(phi, r) {
    let mod = r % 7

    if (mod == 0) {
        phi = 22/7
    } else {
        phi = 3.14
    }

    return phi
}

function areaCircumference(phi, r) {
    let area = phi * r * r
    let circumference = 2 * phi * r
    return {area, circumference}
}

function output(area, circumference) {
    console.log("Area:", area)
    console.log("Circumference:", circumference)
}

phi = selectPhi(phi, r)
result = areaCircumference(phi, r)
output(result.area, result.circumference)