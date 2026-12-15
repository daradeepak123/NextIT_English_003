import { feeDetails } from "./Calculator"

function setOfInstructions(studentName: string,courseFee:number,AdmFee:number) {
console.log("Hello " + studentName + ", welcome to NextIT")
console.log("Class will get started by 9AM")
techStack()
console.log("Class will end at 10AM")
feeDetails( courseFee, AdmFee)
console.log("---------------------------------")
}

function techStack() {
commonTechStack()
console.log("We will be showing you the following tech stack")
console.log("- JavaScript")
console.log("- TypeScript")
console.log("- Playwright")
console.log("- AI Tools")
}


function commonTechStack() {
    console.log("We will be discussing the following common tech stack:")
    console.log("- Excel")
    console.log("- Notepad")
}



setOfInstructions("Student", 20000, 5000)
setOfInstructions("Student1", 30000, 5000)
setOfInstructions("Student2", 30000, 5000)
setOfInstructions("Student3", 30000, 5000)
setOfInstructions("Student4", 30000, 5000)
setOfInstructions("Student5", 30000, 5000)
setOfInstructions("Student6", 30000, 5000)
setOfInstructions("Student7", 30000, 5000)
setOfInstructions("Student8", 30000, 5000)
setOfInstructions("Student9", 30000, 5000)
setOfInstructions("Student10", 30000, 5000)
setOfInstructions("Studentn", 30000, 5000)




// Admin


techStack()

