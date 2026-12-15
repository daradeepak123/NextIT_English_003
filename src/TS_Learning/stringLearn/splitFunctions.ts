import { reverseStringData,checkPalindrome } from "./allStringLogics"

let sentence:string="mom and dad are going to meet madam"
let words:string[]=sentence.split(" ")
let listPalindromeWords:string[]=[]

for(let i=0;i<words.length;i++)
{
   let flag:boolean=checkPalindrome(words[i])

}
console.log(listPalindromeWords.length)