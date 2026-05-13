let y=Number(prompt("Enter a number"))

if(y%2==0){
    console.log("even number")
}else{
    console.log("odd number")
}
let num1=Number(prompt("Enter num1"))
let num2=Number(prompt("Enter num2"))
let num3=Number(prompt("Enter num3"))

if ((num1>num2)&&(num1>num3)){
    console.log("num1 is the largest")
}else if((num2>num1)&&(num2>num3)){
    console.log("num2 is largest")
}else{console.log("num3 is largest")}

let age=age(prompt("enter age"))
if (voter>=18){
    console.log("eligible for voting")
}else{
    console.log("not eligible for voting")
}
let num=length(prompt("enter length"))
if(length<8){
    console.log("too short")
}else{
    console.log("correct format")
}
let age=number(prompt("enter age"))
if(age<12){
    console.log("ticket price==500")
}else if(age<18){
    console.log("ticket price==650")
}else if(age>=18){
    console.log("ticket price==880")
}else{
    console.log("invalid input")
}
