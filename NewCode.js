console.log("21")
console.log("Hello")
console.log("javascript")

let fname="ginni"
console.log(typeof fname);
console.log(fname);

let marks=90.5
console.log(typeof marks);
console.log(marks);

let status=true
console.log(typeof status);
console.log(status);

let address=null
console.log(typeof address);
console.log(address);

let x=10
console.log(typeof x);
console.log(x);

let y=undefined
console.log(typeof y);
console.log(y);

let z=null
console.log(typeof z);

let name="ginni is a good girl"
console.log(name.length);

console.log(name.toUpperCase());

console.log(name.toLowerCase());

console.log(name.includes("g"))
console.log(name.includes("G"))

console.log(name.startsWith("g"))
console.log(name.endsWith("i"))

console.log(name.split(" "))
console.log(name.split("i"))

console.log(name.replace("ginni is a automation tester working in mnc with high salary","hero"))

let lname="Marko ji with good 18lakh salary"

console.log(lname.replace("Marko ji with good 18lakh salary","hero"))
console.log(lname.replace("Marko ji with good 18lakh salary","hero").split(" ").reverse().join(" "));
console.log(lname);
console.log(lname.reverse)

let test="Automation testing is very easy to learn"

console.log(test.split(" ").reverse().join(" "));


let arr=lname.split("")
console.log(arr[1]);
console.log(lname.trim());  

let ltest= "    mohit     "

console.log(ltest.trim());
let replaceltest=ltest.replace("mohit","hero").trim();  
console.log(replaceltest);
console.log("Feature branch code");
let finalmsg="total price is 200 usd"
let value=finalmsg.split(" ")[3]
console.log(typeof value);
 let price=parseInt(value)
 console.log(typeof price);
 console.log(price);

 if(price==200){
    console.log("price is correct");
 }else{
    console.log("price is incorrect");
 }