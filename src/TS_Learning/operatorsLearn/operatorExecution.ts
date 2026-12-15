

import {lessThan,orOperator} from './operatorLogic'
import {add} from '../calculator/logicalCalc'

let result:boolean=lessThan(10,20)
console.log(result)


let friend1:number=100
let friend2:number=200
let friend3:number=200


let addValue:number=add(friend1,friend2)

result=lessThan(addValue,friend3)
console.log(result)

let orResult:boolean=orOperator(true,result)