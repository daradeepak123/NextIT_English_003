

let nameUser: string = "Ram"
let locArea: string = "t"   // r  for villages    t for towns    u for cities
let purpose: string = "co"  // ho housing  co  comm  in industr
let lstMonthUnits: number = 1000
let curMonthUnits: number = 1500
let units = curMonthUnits - lstMonthUnits
let billAmount: number = 0

if (locArea == "r") {
    if (purpose == "ho") {
        if (units > 0 && units <= 200) {
            billAmount = units * 2
        }
        else if (units > 200 && units <= 400) {
            billAmount = units * 4
        }
        else if (units > 400 && units <= 700) {
            billAmount = units * 6
        }
        else if (units > 700 && units <= 800) {
            billAmount = units * 8
        }
        else if (units > 800) {
            billAmount = units * 10
        }
        else {
            console.log("give correct details and request employee to do survey")
        }
    }
    else if (purpose == "co") {
        if (units > 0 && units <= 200) {
            billAmount = units * 2
        }
        else if (units > 200 && units <= 400) {
            billAmount = units * 4
        }
        else if (units > 400 && units <= 700) {
            billAmount = units * 6
        }
        else if (units > 700 && units <= 800) {
            billAmount = units * 8
        }
        else if (units > 800) {
            billAmount = units * 10
        }
        else {
            console.log("give correct details and request employee to do survey")
        }
    }
       else if (purpose == "in") {
        if (units > 0 && units <= 200) {
            billAmount = units * 2
        }
        else if (units > 200 && units <= 400) {
            billAmount = units * 4
        }
        else if (units > 400 && units <= 700) {
            billAmount = units * 6
        }
        else if (units > 700 && units <= 800) {
            billAmount = units * 8
        }
        else if (units > 800) {
            billAmount = units * 10
        }
        else {
            console.log("give correct details and request employee to do survey")
        }
    }

}
else if (locArea == "t") {
    if (units > 0 && units <= 200) {
        billAmount = units * 4
    }
    else if (units > 200 && units <= 400) {
        billAmount = units * 8
    }
    else if (units > 400 && units <= 700) {
        billAmount = units * 10
    }
    else if (units > 700 && units <= 800) {
        billAmount = units * 12
    }
    else if (units > 800) {
        billAmount = units * 15
    }
    else {
        console.log("give correct details and request employee to do survey")
    }

}

else if (locArea == "u") {


    if (units > 0 && units <= 200) {
        billAmount = units * 6
    }
    else if (units > 200 && units <= 400) {
        billAmount = units * 9
    }
    else if (units > 400 && units <= 700) {
        billAmount = units * 12
    }
    else if (units > 700 && units <= 800) {
        billAmount = units * 15
    }
    else if (units > 800) {
        billAmount = units * 20
    }
    else {
        console.log("give correct details and request employee to do survey")
    }
}
else {
    console.log("Enter correct location with r/t/u only")
}



billAmount += 150

console.log("Hello mr/ms " + nameUser + ", you need to pay " + billAmount)


