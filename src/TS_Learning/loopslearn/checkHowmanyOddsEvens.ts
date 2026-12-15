

let odd:number=0
let even:number=0

for(let i=1;i<=100;i++)
{
	if(i%2==0)
	{
		console.log("This is even number "+i)
        even++
	}
	else
	{
		console.log("This is odd number "+ i)
	}

}

console.log("Even numbers count is ->"+ even)
console.log("Odd numbers count is ->"+ odd)