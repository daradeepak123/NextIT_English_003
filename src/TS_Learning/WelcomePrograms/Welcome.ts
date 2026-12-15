

import { setOfInstructions } from "./welcomeStudents";

console.log("Welcome to NextIT"+10)




let stuList:string[]=[]

for(let i=1;i<=4;i++)
{
    stuList.push("student"+i)
}

for(let i=0;i<stuList.length;i++)
{
    setOfInstructions(stuList[i])
}