




const a: number = 10
const b: number = 20


console.log(a)
console.log(b)


let classesHappened:number=10

let xyz = "Hello World"

console.log(typeof xyz)

xyz="Hello World"

console.log(typeof xyz)


numberLearn(100)

function numberLearn(num:number)
{
    let storeNum:number=num
    console.log(storeNum)
    console.log(num)
}

function addressLearn(add:string)
{
    console.log(add)
}

function booleanLearn(bool:boolean)
{
    console.log(bool)
}

booleanLearn(true)

addressLearn("6th floor, Nilgiri Block, ADITYA ENCLAVE, 604/B, Kumar Basti, Ameerpet, Hyderabad, Telangana 500038")

numberLearn(50)



function batchDetails(batchName:string, batchStartDate:number, batchEndDate:number, batchTime:string, batchActive:boolean)
{
    console.log("Batch Name: "+batchName)
    console.log("Batch Start Date: "+batchStartDate)
    console.log("Batch End Date: "+batchEndDate)
    console.log("Batch Time: "+batchTime)
    console.log("Batch Active: "+batchActive)
}



batchDetails("TypeScript", 5, 30, "10:00 AM - 12:00 PM", true)





let ss:any="Hello World"
console.log(typeof ss)
ss=100
console.log(typeof ss)


let aa: string | number | boolean = "Hello World"
console.log(typeof aa)
aa=100
console.log(typeof aa)
aa=false