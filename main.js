'use strict'

let num = "11"

function toDecemical (s) {
  let numsArray = s.split("");
	let result = 0;
  let counter = numsArray.length - 1;
		
		for ( let i = 0; i < numsArray.length; i++) {
			result += numsArray[i] * 2**counter;
      counter--;
		}
		
		return result;
}

console.log(toDecemical(num));