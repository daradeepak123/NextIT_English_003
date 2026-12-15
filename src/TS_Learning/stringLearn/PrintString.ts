

let strPrint:string="hello world hello world"

console.log(strPrint)


for(let i=0; i<strPrint.length; i++)
{
    console.log(strPrint.charAt(i))
}


for(let i=strPrint.length-1; i>=0; i--)
{
    console.log(strPrint.charAt(i))
}
console.log("------------------------------")


for(let i=strPrint.length-1; i>=0; i--)    // 
{
    process.stdout.write(strPrint.charAt(i))
}