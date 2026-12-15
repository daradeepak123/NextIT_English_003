import { getAssetAsBlob } from "node:sea"





interface Student{
	name:string
	phone:number
	isActive:boolean
}


function displayDetails(abc:Student)
{
	console.log(abc)
}





let stu1:Student ={
	name:"Student1",
	phone:9999999999,
	isActive:true
}


let stu2:Student ={
	name:"Student2",
	phone:9999999999,
	isActive:true
}
let stu3:Student ={
	name:"Student3",
	phone:9999999999,
	isActive:true
}
let stun:Student ={
	name:"Student1",
	phone:9999999999,
	isActive:true
}


console.log(stu1)
console.log(stu1.name)

displayDetails(stu1)
displayDetails(stu1)

let str:string="some random data"

function abc()
{
	let aabb:number=100
    console.log(aabb)
}

console.log(str)


let inArr:Student[]=[]

inArr.push(stu1)
inArr.push(stu2)
inArr.push(stu3)
inArr.push(stun)
console.log("array Data ")
console.log(inArr[1].phone)