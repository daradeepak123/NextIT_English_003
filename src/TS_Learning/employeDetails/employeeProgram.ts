class Employee {
    empID: number;
    empName: string;
    empEmail: string;
    empDesig: string;
    empSalary: number;
    empAge: number;
    empGender: string;
    empAddress: string;
    empPHno: string;
    empStatus: boolean;
    static company: string = "Infosys";
    trainingInstuite: string;

    // Constructor
    constructor( empIdd: number,empName: string,empEmail: string,empDesig: string,empSalary: number,empAge: number,empGender: string,empAddress: string,empPHno: string,empStatus: boolean,trainingInstuite: string) {
        this.empID = empIdd;
        this.empName = empName;
        this.empEmail = empEmail;
        this.empDesig = empDesig;
        this.empSalary = empSalary;
        this.empAge = empAge;
        this.empGender = empGender;
        this.empAddress = empAddress;
        this.empPHno = empPHno;
        this.empStatus = empStatus;
        this.trainingInstuite = trainingInstuite;
    }

    displayDetails() {
        console.log("Employee ID is " + this.empID);
        console.log("Employee Name is " + this.empName);
        console.log("Employee Email is " + this.empEmail);
        console.log("Employee Designation is " + this.empDesig);
        console.log("Employee Salary is " + this.empSalary);
        console.log("Employee Age is " + this.empAge);
        console.log("Employee Gender is " + this.empGender);
        console.log("Employee Address is " + this.empAddress);
        console.log("Employee Phone Number is " + this.empPHno);
        console.log("Employee Status is " + this.empStatus);
        console.log("Employee Company is " + Employee.company);
        console.log("Employee Training Institute is " + this.trainingInstuite);
        console.log("------------------------------------------------------");
    }
}

// Creating Employee 1 Object
let emp1: Employee = new Employee(1,"Ram","Ram@infosys.com","Test",100000,25,"male","Hyderabad","9999999999",true,"NextIT");

// Printing Employee 1 Details
emp1.displayDetails();


// Creating Employee 2 Object
let emp2: Employee = new Employee(2,"Krish", "Ram@infosys.com","Test",150000, 28,"male", "Hyderabad","9999999999",true, "NextIT");

emp2.displayDetails();