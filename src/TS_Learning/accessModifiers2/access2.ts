import { AccessModifiers1 } from "../accessModifiers1/access1";

let obj1: AccessModifiers1 = new AccessModifiers1();
obj1.a = 10
obj1.method1()





class AccessModifiers2 extends AccessModifiers1 {
    obj1: AccessModifiers1 = new AccessModifiers1();

    protected abc:number=10

    method2() {
        console.log(obj1.a);
        console.log(this.c);
    }

    method3() {
        console.log(obj1.a);
    }
}


class AccessModifiers3 extends AccessModifiers2 {

    method3() {
        console.log(this.abc);
    }

    public mod3:number=this.abc
    methodd(){
        console.log(this.a)
        this.method3()
    }


}


class hir{
public abcd:number=10

}

class hir1 extends hir{
h1:number=this.abcd
}

class hir2 extends hir{
h2:number=this.abcd
}

class hir3 extends hir{
    h3:number=this.abcd
}










