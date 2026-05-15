// let name="Kate"
// console.log(name)
// console.log$(name)

// let DOB=Number(prompt("Enter DOB"))
// let currentyear=Number(prompt("Enter current year"))

// let age = currentyear - DOB
// months=age*12
// days=age*365
// console.log(age)
// console.log(months)
// console.log(days)
// let num1=Number(prompt("Enter num1"))
// let num2=Number(prompt("Enter num2"))
// let num3=Number(prompt("Enter num3"))
// let num4=Number(prompt("Enter num4"))

// if ((num1>num2)&&(num1>num3)&&(num1>num4)){
//     console.log("num1 is the largest")
// }else if((num2>num1)&&(num2>num3)&&(num2>num4)){
//     console.log("num2 is largest")
// }else if((num3>num1)&&(num3>num2)&&(num3>num4)){
//     console.log("num3 is largest")
// }else{
//     console.log("num 4 is largest")
// }

for(let i=1; i<=3; i++){
    let email=prompt("enter email")
    let password=prompt("enter password")
    if (email==="admin@Mail.com"&&password==="Admin@123"){
        console.log("Login is successful")
        break
    
    }else{
        console.log("invalid username or password")
    }
    if (i===3) {
        console.log("You have been blocked")
    }
}
let num1=prompt("enter num1")
let num2=prompt("enter num2")
let total=num1+num2

