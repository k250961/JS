// let a =5
// let x=3;
// console.log("a>x && x==4: ", a>x && x==4)

// const profile=  {
//     name: "Ahsan Abbasi",
//     posts: 195,
//     followers: 594000,
//     following: 4
// };
// console.log(profile)f

// var city = ["kar","lahore"]
// console.table(city)

// let mode = "1123hj";
// let color;

// if (mode=="black") {
//     color="black";
// } else{
//     color="white";
// }
// console.log(color)

// let num = 81;
// if (num % 2 == 0)
// {
//     console.log(num,"is even");
// }
// else 
// {
//     console.log(num,"is odd");
// }

// let x=800;

// if (x%2==0){
//     console.log(x,"is even");
// } else{
//     console.log("odd")
// }
// let age=17;
// let result= age>=18 ? "adult" : "Young"
// console.log(result)

// alert("hello");

// prompt("hello");

// let grade= prompt("Enter your marks");
// let score;

// if (grade >= 80 && grade <= 100){
//     score= "A";
// } else if (grade>= 70 && grade<= 79){
//     score= "B";
// } else if(grade >= 60 && grade<= 69){
//     score= "C"
// } else if(grade >= 50 && grade <= 59){
//     score= "D"
// } else{
//     score= "F"
// }
// console.log("Your grade is",score)

// for (let i = 0; i<10; i++)
// {
//     console.log("hello", i );
// }
// console.log(i); // error, if we use var instead, then it wil show 10

// let str = "Ahsan Abbasi";
// let size = 0;

// for (let i of str)
// {
//     console.log("i = ", i);
//     size++;
// }
// console.log("length : ", size);

// let student=  {
//     name: "Ahsan Abbasi",
//     posts: 195,
//     followers: 594000,
//     following: 4,
// };

// for (let i in student)
// {
//     console.log("key: ", i, "-> value : ", student[i]);
// }

// let name= prompt("Enter your name");
// let id= "@" + name + name.length;
// console.log(id);

// let gameNum = 50;
// let user;
// let user = prompt("Enter user number: ");

// do{
//     user = prompt("Enter user number: ");
// }while(user!=gameNum)
// console.log("You guess correctly");

// let str = `Ahsan Abbasi`; // template litral
// console.log(typeof str)

// let obj= {
//     name: "Ahsan",
//     class: 12,
// };

// let output = `the name is ${obj.name} and class is ${obj.class} and the sum is ${1+2+3}`;
// console.log(output);

// let str = "Ahsan Abbasi";
// let new_str = str.toUpperCase();
// let new_str_2 = str.trim();
// console.log(str);
// console.log(new_str);
// console.log(new_str_2);

// string is immutable matlab existing string me change nhi krskte 

// let str = "Ahsan Abbasi sa sa";
// let str2= "Salman Abbasi";
// console.log(str.concat(str2));
// console.log("I am "+ 123  + str + str2);
// console.log(str.replaceAll("sa", "m"));

// let marks = [12, 45, 34, 78, 64, 89];
// // marks.splice(2, 2, 100, 101);
// marks.splice(2, 1); //add
// // marks.splice(2, 1); //delete
// // marks.splice(2, 1, 100); //replace

// // marks.push(19, 70);
// // console.log(marks);
// // marks.pop();
// console.log(marks);
// console.log(marks.toString());
// console.log(typeof marks);

// let heroes = ["ahsan", "abbasi"];
// let star = ["abdul", "ahad"];

// let starhero = heroes.concat(star);
// console.log(starhero);

// arrays are mutable(changeable)
// .slice, .shift del from start, .unshift, .pop, .push,.splice, .length

// let companies  = ["google", "microsoft", "sadapay", "oracle"];
// companies.shift();

// companies.splice(2,1,"Uber");
// companies.push("Amazon");

// let items = [250, 645, 300, 900, 50]

// let i=0;
// for (let item of items)
// {
//     items[i] = items[i] * 90/100;
//     console.log(`after 10% discount value at ${i}: ${items[i]}`);
//     i++;
// }

// for (let i = 0; i<items.length; i++)
// {
//     let offer = items[i]/10;
//     items[i]-=offer;
// }
// console.log(items);


// FUNCTIONS

// function sum(x,y)
// {
//     s = x+y;
//     return s;
// }

// const arrowSum = (a,b) => {
//     return a+b;
// }

// const multiply = (x,y) =>
// {
//     return x*y;
// } 

// const printhello = () =>
// {
//     console.log("Hello JS");
// }

// let val = arrowSum(3,4);
// let m = multiply(6,7);
// console.log(m);
// console.log(val)
// printhello();

//practice

// function vowels(str)
// {
//     let count =0;
//     for (let i of str)
//         {
//             if (i=='a' || i=='e' || i=='i' || i=='o' || i=='u')
//                 count++;
//         }
        
//         console.log(count);
// }

// const vowels = (str) =>
// {
//     let count =0;
//     for (let i of str)
//         {
//             if (i=='a' || i=='e' || i=='i' || i=='o' || i=='u')
//                 count++;
//         }
        
//         console.log(count);
// }

// let str = prompt("Enter a word or sentence");
// vowels(str);

//let arr = [1,2,3,10,4,5]

// let arr = ["Ahsan", "Ahmed","Abrar"];


// arr.forEach(function printVal (val)
// {
//     console.log(val);
// })

// arr.forEach((val, idx, arr) =>
// {
//     console.log(val.toUpperCase(), idx, arr);
// });

// arr.forEach((num) =>
// {
//     console.log(num*num);
// }); 
// // for each new array nhi banata 

// let calSq = (num) =>
// {
//     console.log(num*num)
// }
// // arr.forEach((calSq));
// // console.log(arr);

// let newArr = arr.map((val) =>
// {
//     return val*2;
// });
// //.map new array banata ha
// console.log(arr);
// console.log(newArr);

// .filter tab use krte jb hamein kch values chahye hoti hn

// let evenArr = arr.filter((val) =>
// {
//     return val % 2 === 0;
// });
// console.log(evenArr);

// jb hamein ek valuse chahye hoti to .reduce use krte 

// let output = arr.reduce((res, curr) =>
// {
//     return res+curr;
// });
// console.log(output);

// let output = arr.reduce((prev, curr) =>
// {
//     return (prev>curr)? prev : curr;
// });
// console.log(output);

// practice
// let marks = [87, 93, 67, 99, 49, 91];
// let toppers = marks.filter((val) =>
// {
//     return val>90;
// });
// console.log(toppers);

// let n =  prompt("Enter a number");
// let arr = [];

// for (let i=0; i<n; i++)
// {
//     arr[i]= i+1;
// }; 
// console.log(arr);

// let output = arr.reduce((prev, curr) =>
// {
//     return prev+curr;
// });
// console.log("sum = ", output);

// let factorial = arr.reduce((prev, curr) =>
// {
//     return prev*curr;
// });
// console.log("factorial = ", factorial);


//DOM
// console.dir(document.body);
// console.log(document.body);
// console.dir(document.body.childNodes[1]);
// document.body.childNodes[7].innerText= "xyz";



// let heading = document.getElementById("heading");
// console.dir(heading);

// let button = document.getElementById("myId");
// console.dir(button);

// let headings = document.getElementsByClassName("heading");
// console.dir(headings);
// console.log(headings);

// let para = document.getElementsByTagName("p");
// console.dir(para);

// let elements = document.querySelector("p"); //1st element
// console.dir(elements);

// let allElements = document.querySelectorAll("p"); //all element
// console.dir(allElements);

// let h = document.querySelector(".heading"); //1st element
// console.dir(h);

// let allh = document.querySelectorAll(".heading"); //all element
// console.dir(allh);

// let button = document.querySelector("#myId"); 
// console.dir(button);
