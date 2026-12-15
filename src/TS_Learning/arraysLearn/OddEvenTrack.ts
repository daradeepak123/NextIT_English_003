import { getCurrentEventLoop } from "node:ffi"


let numbers:number[]=[]
let evenNum:number[]=[]
let oddNum:number[]=[]

for(let i=1;i<=100;i++)
{
numbers.push(i)
}



for(let a of numbers)
{
    if(a%2==0)
    {
        evenNum.push(a)
    }
    else
    {
        oddNum.push(a)
    }
}


let finalNum:number=evenNum.length+oddNum.length

if(finalNum==numbers.length)
{
    console.log("each and every number is covered")
}
else
{
    console.log("some numbers are missing")
}


for(let a of evenNum)
{
    console.log("this is even number ->"+a)
}

for(let a of oddNum)
{
    console.log("this is odd number ->"+a)
}