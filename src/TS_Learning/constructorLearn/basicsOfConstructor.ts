

class ConstructorLearn {

    a: number
    b: string
    constructor(num: number, str: string) {
        this.a = num
        this.b = str
    }
    aa() {
        console.log(this.a)

    }

    xyz(num: number, str: string) {
        this.a = num
        this.b = str
        this.aa()
    }

}

let obj: ConstructorLearn = new ConstructorLearn(100, "abc")

obj.aa()
obj.xyz(400, "qwe")



















console.log(obj.a)
let obj1: ConstructorLearn = new ConstructorLearn(5000, "xyz")
obj1.xyz(500, "asd")
console.log(obj1.a)
let obj2: ConstructorLearn = new ConstructorLearn(6000, "hello")