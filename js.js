//########## task3###############//
let array=[1,2,3,4,5];
console.log(array);
//########## task3###############//
let num=[1,2,3,4,5];

for (let i = 0; i <num.length; i++) {
    const element =num[i];
    console .log(element);
    
}

//########## task3###############//
let n=[1,2,3,4,5];
console .log(Array.isArray(n));
//########## task3###############//
let n1={0:"a",1:"b",2 :"c",length:3};
let arr=Array.from(n1);
console.log(arr);
//########## task3###############//
let arrayy =[1,2,3,4,5];
arrayy[arrayy.length]=6;
console.log(arrayy);

//########## task3###############//
//########## task3###############//
//########## task3 --MID ###############//
let INPPUT =[...[1,2,3], ...[4,5,6]];
console.log(INPPUT);
//########## task3 --MID ###############//
//let numb =[1,2,3,4,5];
//console.log(numb.indexOf());//

//########## task3 --MID ###############//
let slice =[1,2,3,4,5,6];
console.log(slice.slice(2,1));

//########## task3 --MID ###############//
let splice=[1,2,3,4,5,6];
console.log(splice.splice(2));

//########## task3 --MID ###############//


let splicce=[1,2,3,4,5,6];
console.log(splicce.join());




//########## task3 --MID 11 ###############//

const word = "hello";
console.log(word.split(""));

//########## task3 --MID 12 ###############//
const aaarrrayy=[1,1,1,4,5,7,8]
const newArray = Array.of(1, 1, 1, 1, 1, 1, 1);
console.log(aaarrrayy); 


//########## task3 --MID  13 ###############//
const numbe3rr=[1,2,3,4,5];
const fill=numbe3rr.fill(0,0,3);
console.log(numbe3rr);
//########## task3 --MID  14 ###############//
const aaarrraayy=[1,1,1,4,5];
console.log(aaarrraayy.copyWithin(0,0,4))

//########## task3 --MID  15 ###############//
const sort=[1,2,3,4,5];
console .log(sort.sort());


//########## task3 --MID  16 ###############//
let reve=["apple","bananaa","cherry"];
console .log(reve.reverse());

//########## task3 --ADVANCED ###############//
const number=[1,2,3,4,5];
const map=number.map(num=>num*2);
console.log(number);

//########## task3 --ADVANCED ###############//
const unmber1=[1,2,3,4,5];
const filter=unmber1.filter(num=>num%2===0);
console.log(unmber1);

//########## task3 --ADVANCED ###############//
const reduced=[1,2,3,4,5];
const sum =reduced.reduce((acc,curr)=>acc+curr,0);
console.log(sum);

