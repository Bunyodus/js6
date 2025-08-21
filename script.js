
const obj = {}
let son = +prompt("Nenchta foydalanuvchi kiritmoxchisiz : ")
for (let i = 1; i <= son; i++) {
    let ism = prompt("Ism kiriting : ","Name")
    let yosh = +prompt("Yoshingizni kiriting : ", 0)
    obj[i]={name:ism,age:yosh}
}
for (const key in obj) {
    console.log(`Foydalanuvchi ${key}: ${obj[key].name}, Yoshi: ${obj[key].age}`);
}
console.log(obj);

const zakaz = cartObj()

let narx = 0
let consol = ""

for (let key in zakaz) {
    consol+=(key+' '+zakaz[key].info+' , ')
    narx += zakaz[key].price
}
console.log(`Sizning buyurtmalaringiz : ${consol}`);
console.log(`Umumiy narx: ${narx}+xizmat narxi (5000) so'm`)