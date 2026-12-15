


export function primeCheck(num:number) {
    let numPrimeCheck: number = num
    let flag: boolean = true

    for (let i: number = 2; i < numPrimeCheck; i++) {
        if (numPrimeCheck % i == 0) {
            flag = false
        }
    }

    if (flag) {
        console.log("Given "+num+" number is prime number ")
    }
    else {
        console.log("given "+num+" number is not a prime number")
    }
}