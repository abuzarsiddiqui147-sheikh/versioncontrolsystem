var a = prompt ("enter your age" ,"your age is:");
alert(a);

var a = prompt ("enter your height","your height is");
alert (a)

var c = prompt ("enter your study","your study is" );
alert(c)

var x = prompt ("enter your date of birth","your date of birth is");
alert(x) 






var x = ("enter your value");
var y = ("your value is :")
var a = +prompt (x,y);
var b = a + 10;
console.log(b);
document.write("the output is" + " " + b); 


var f = ("enter your value");
var g = ("your value is:");
var a = +prompt(f,g)
var b = a * 2;
console.log(b);
document.write("the output is" + " " + b );


var c = ("enter your marks");
var d = (" your marks is :");
var x = +prompt(c,d);
var y = x + 5;
console.log (y)
document.write("your marks is" + " " + y )


var age = +prompt ("enter your age");
if (age == 14) {
    alert ("your age is equal")
}
else if (age < 14){
    alert("your age is less")
}
else{  
    alert("your age is more")
}



var age = +prompt ("enter your age");
if ( age == 18) {
    alert("your age is equal")
}
else if (age < 18){
    alert("your age is less")
}
else{
    alert("yor age is more")
}


var marks = +prompt("enter your marks");
if (marks == 80) {
    alert("A")
}
else if (marks < 80) {
    alert("B")
}
else{
    alert("A+")
}



var age = +prompt ("enter your age");
var gender  =prompt ("enter your gender") 
if (age >18  || gender == "male") {
alert("you are allowed to ride ")
}
else{
    alert ("you are not allowed")
}




var age = +prompt ("enter your age");
var gender = prompt ("enter your gender")
if(age > 20 && gender == "male" ){
    alert("you are allowed")
}
else{
    alert("you are not allowed")
}




var age = +prompt ("enter your age");
var gender = prompt ("enter your gender")
if(age > 20 && gender == "male" ){
    alert("you are selected for saylani welfare staaf")
}
else{
    alert("you are not selected")
}




var a = "5" ;
if(a === 5) {
    alert("true")
}
else {
    alert("false")
}


var a = ("10");
if (a == 10) {
    alert(true)
}
else{
    alert("false")
}


var a = 10;
var b = 30;
var x = 60;
var y = 20;
if (a+b === x-y){
   alert("correct")
}
else{
alert("incorrect")
}


var a = 20;
var b = 60;
var c = 120;
var d = 40;
if(a+b === c-d){
    alert("correct")
}
else{
    alert("incorrect")
}


var a = 50;
if (a !== 20){
document.write("correct")
}
else{
    
document.write("incorrect")
}






var percent = +prompt("enter your percentage")
if(percent >= 80 && percent <= 100 ){
    alert("A+")
}
else if(percent >= 70 && percent <= 80){
    alert("A")
}
else if(percent >= 60 && percent <= 70){
    alert("B")
}
else if(percent >= 50 && percent <= 60){
    alert("C")
}
else if(percent >= 40 && percent <= 50){
    alert("D")
}
else if(percent >= 33 && percent <= 40){
    alert("E")
}
else if(percent >= 0  && percent<= 33){
    alert("F")
}
else{
    alert("you did not write the code")
}



var name = "abuzar";
var name1 = "ali";
var name2 = "umer";
console.log (name2)



var students = ("abuzar","ali","umer")
console.log(students[0])
 




var students = ["abuzar","ali","umer"]
alert( "welcome" + students[1])


var names = [];

names[0] = "abuzar";
names[1] = "ali";
names[2] = "umer";

console.log(names)


var students = ["abuzar","ali","umer"]
students.pop()
console.log(students)





var students = ["abuzar","ali","umer"]
students.push("mohsin")
console.log(students)



var students = ["abuzar","ali","umer"]
students.shift()
console.log(students)


var students = ["abuzar","ali","umer"]
students.unshift("mohsin")
console.log(students)


var students = ["abuzar","ali","umer"]
students.splice(0,1,"moshin")
console.log(students)


var students = ["abuzar","ali","umer"]
students.splice(1,1)
console.log(students)



var students = ["abuzar","ali","umer","mohsin","saleem"]
var copyStudents = students.slice(1,4)
console.log(students);
console.log(copyStudents);



var months = ["january","february","march","april","may"]
var copyMonths = months.slice(0,3)
console.log(months);
console.log(copyMonths);