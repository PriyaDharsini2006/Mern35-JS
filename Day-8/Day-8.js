// let a=["Apple","Banana","Mango","Grapes","Orange"];

// //(...)
// // console.log(...fruits)

// let b=[...a]
// // let b=a;

// b.push("Pineapple");
// console.log(b);
// console.log(a);


// let b=[1,2,3,4]
// let a=[5,6,7,8]

// let c=[...b,...a]


// console.log(c)
// //[1,2,3,4,5,6,7,8]


// let numbers=[2,3];
// let updatedNumbers=[1,...numbers,4]
// console.log(updatedNumbers)

// let students={
//     name:"John",
//     age:20,
//     city:"New York"
// }

// let newStudents={
//     ...students,
//     age:21,
//     country:"USA"
// }

// console.log(newStudents)



// function add(...numbers){
//     // console.log(numbers)
//     let s=0;
//     for(let i of numbers){
//         s+=i;
//     }
//     console.log(s);
// }

// add(1,2,3,4,5,6,7,8,9)


// function student(name,...marks){
//     console.log(name);
//     console.log(marks);
// }

// student(90,80,70,60,50,"John")


// let student={
//     name:"John",
//     age:20,
//     city:"New York"
// }

// let {name,...other}=student;

// console.log(name);
// console.log(other);


// let n="John training center";
// // console.log(name.length)
// // console.log(n.toUpperCase())
// // console.log(n.toLowerCase())
// // console.log(n.length)
// // console.log(n.trim().length)
// // console.log(n.charAt(2))
// // console.log(n.includes("priya"))
// // console.log(n.startsWith("center"))
// // console.log(n.endsWith("john"))
// // console.log(n.slice(0,4))
// console.log(n.split(" "))


//destructuring
// let students=["John","Alice","Bob","David","Eva"]
// // let name=students[0];
// // let name1=students[1];
// // let name2=students[2];
// // let name3=students[3];
// // let name4=students[4];

// let [name0,,,,name4]=students;

// console.log(name0,name4)


// let student={
//     name:"John",
//     age:20,
//     city:"New York"
// }

// // let name=student.name;
// // let age=student.age;
// // let city=student.city;

// let {name,age,city}=student;
// console.log(name,age,city)


// let marks=[90,80,70,60,50]

// 1.add 5 marks to all
// 2.find who scored more than 70
// 3.total marks

// for(let i=0;i<marks.length;i++){
//     marks[i]+=5;
// }
// console.log(marks)


// let vmarks=marks(function(num){
//     return num+5;
// })
// console.log(vmarks)


// for(let i=0;i<marks.length;i++){
//     if(marks[i]>70){
//         console.log(marks[i])
//     }
// }

// let vmarks=marks.filter((num)=>{
//     if(num>70){
//         console.log(num)
//     }
// })

// let s=0;
// for(let i=0;i<marks.length;i++){
//     s+=marks[i];
// }
// console.log(s)


// let marks=[90,80,70,60,50]

// let t=marks.reduce((acc,num)=>{
//     console.log(acc,num)
//     return acc+num;
// })

// console.log(t)