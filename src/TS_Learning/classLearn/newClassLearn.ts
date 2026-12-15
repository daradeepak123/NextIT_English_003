


export class learnBasics{

    static a:number=100
    b:string="hello"
   
    hello()
    {
        console.log("this is hello method")
    }


    static staticabc()
    {
        let a:string="some random data"
        a="hello"
        console.log(a)
        learnBasics.a=200
        console.log(learnBasics.a)
        console.log(this.a)
    }
}

console.log(learnBasics.a)

let obj:learnBasics=new learnBasics()

console.log(learnBasics.a)

learnBasics.staticabc()
obj.hello()

obj.hello()


console.log(b)