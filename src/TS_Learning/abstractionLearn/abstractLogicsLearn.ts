



abstract class Car {
    public abstract fourWeels()
    public abstract fourDoors(): void
    public abstract windShield(): void
    public abstract fiveOr7SeatingCapacity(): void

    public seatBelt()
    {
        console.log("Standard Seat Belt")
    }
}
class Maruthi extends Car{

    public  fourWeels(): void{
        console.log("basic standards")
    }
    public  fourDoors(): void{
        console.log("basic standards")
    }
    public  windShield(): void{
        console.log("basic standards")
    }
    public  fiveOr7SeatingCapacity(): void{
        console.log("basic standards")
    }
}

class ford extends Car{

    public  fourWeels(): void{
        console.log("medium standards")
        console.log("hello")
    }
    public  fourDoors(): void{
        console.log("medium standards")
    }
    public  windShield(): void{
        console.log("medium standards")
    }
    public  fiveOr7SeatingCapacity(): void{
        console.log("medium standards")
    }
}





let objCar:Car=new ford()

objCar.fourDoors()



objCar=new Maruthi()

objCar.fourDoors()
