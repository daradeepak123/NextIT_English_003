let starNum: number = 5

for (let i = starNum; i >= 1; i--) {
	
    
    for (let j = 1; j <= i; j++) {
		process.stdout.write("* ")
	}
	console.log()
}