const circle = {
    r : 7,
    phi : 0,
    area : 0,
    circumference : 0,
    selectPhi : function(){
    
        let mod = this.r % 7

        if (mod == 0) {
            this.phi = 22/7
        } else {
            this.phi = 3.14
        }

        return this.phi
    },
    areaCircumference : function() {
        circle.selectPhi(),
        this.area = this.phi * this.r * this.r
        this.circumference = 2 * this.phi * this.r
        return this.area, this.circumference
    },
    output : function() {
        circle.areaCircumference()
        console.log("Area:", this.area)
        console.log("Circumference:", this.circumference)
    }
}

circle.output()

circle.r = 21
circle.output()

circle.r = 15
circle.output()

circle.r = 9
circle.output()