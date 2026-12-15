import { resolve } from 'dns'
import {add,sub,mul,div} from './logicalCalc'
import {learnBasics} from '../classLearn/newClassLearn'

let a:number=100
let b:number=200

let res:number=add(a,b)

add(100,100)

console.log(add(res,100))


let o:learnBasics=new learnBasics()