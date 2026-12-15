


export function reverseStringData(str: string): string {
    let strRev: string = str
    let reverseString: string = ""
    for (let i = 0; i < strRev.length; i++) {
        reverseString = strRev.charAt(i) + reverseString
    }
    return reverseString;
}

export function checkPalindrome(str: string): boolean {
    let revStr: string = reverseStringData(str)
    let flag: boolean 
    if (revStr == str) {
        console.log(str + " is a palindrome")
        flag = true
    } 
    else {
        console.log(str + " is not a palindrome")
        flag = false
    }  
   return flag
}