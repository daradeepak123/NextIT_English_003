import { reverseStringData } from "./allStringLogics";

let wordPalCheck:string="malayalam"

let reverseWord:string=reverseStringData(wordPalCheck)


if(wordPalCheck==reverseWord)
{
    console.log("Given " + wordPalCheck + " is a palindrome")
}
else
{
    console.log("Given " + wordPalCheck + " is not a palindrome")
}

