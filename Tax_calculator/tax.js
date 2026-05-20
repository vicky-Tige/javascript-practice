let basic_salary=Number(prompt("enter basic_salary"))
let benefits=Number(prompt("enter benefits"))
let gross_salary=basic_salary+benefits

console.log(gross_salary)
if(gross_salary<=5999){
    console.log(Nhif===150)
}else if(gross_salary>=600&&gross_salary<=7999){
    console.log(Nhif===300)
}else if(gross_salary>=8000&&gross_salary<=11999){
    console.log(Nhif===400)
}else if(gross_salary>=12000&&gross_salary<=14999){
    console.log(Nhif===500)
}else if(gross_salary>=15000&&gross_salary<=19999){
    console.log(Nhif===600)
}else if(gross_salary>=20000&&gross_salary<=24999){
    console.log(Nhif===750)
}else{
    console.log(Nhif===850)
}
if(gross_salary>18000){
    nssf=18000*0.6
}else{
    nssf=gross_salary*0.6
}
console.log(nssf)

NHDF=gross_salary*0.015
console.log(NHDF)

taxable_income=gross_salary-(nssf+NHDF+NHIF)
console.log(taxable_income)

