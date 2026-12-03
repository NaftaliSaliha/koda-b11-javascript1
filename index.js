let r = 7

function selectPhi (r) {
    let mod = r % 7

    if (mod == 0) {
        phi = 22/7
    } else {
        phi = 3.14
    }

    return phi
}

function areaCircumference (r, cb) {
    let phi = cb(r)
    let area = phi * r * r
    let circumference = 2 * phi * r
    return {area, circumference}
}

function output (r, selectPhi, areaCircumference) {
    let result = areaCircumference(r, selectPhi)
    console.log("Area:", result.area)
    console.log("Circumference:", result.circumference)
}

output(r, selectPhi, areaCircumference)

r = 21
output(r, selectPhi, areaCircumference)

r = 15
output(r, selectPhi, areaCircumference)

r = 9
output(r, selectPhi, areaCircumference)