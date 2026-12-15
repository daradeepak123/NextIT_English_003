

interface LoginTest{
	uName:string
	pwd:string
	validationMessage:string
}

export const correctDetails:LoginTest={
	uName: "Admin",
	pwd: "admin123",
	validationMessage: "Dashboard"
}

export const incorrectDetailsPwd:LoginTest={
	uName: "Admin",
	pwd: "admin12",
	validationMessage: "Invalid credentials"
}
export const incorrectDetailsUname:LoginTest={
	uName: "Admin",
	pwd: "admin12",
	validationMessage: "Invalid credentials"
}