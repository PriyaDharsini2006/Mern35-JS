//spread operator
// const arr1=[10,20,30]
// const arr2=[40,50,60]

// console.log([...arr1,...arr2])

//[10,20,30,40,50,60]

// const arr4=[...arr1,...arr2]
// console.log(arr4)

// const arr3=[0,...arr1]
// console.log(arr3)


// let student={
//     name:"John",
//     age:20,
//     department:"CSE"
// };


// let UpdatedStudent={
//     ...student,
//     age:21
// }

// console.log(UpdatedStudent)


//Rest operator
// function add(a,...c)
// {
//     console.log(a,c)
// }

// add("priya",10,20,30,40)




// let colors=["red","green","blue","yellow"]

// let [f,,s]=colors
// console.log(f)
// console.log(s)


// let v=[1,2,3,4,5]
// let [a,,b]=v
// console.log(a+b)


// let student={
//     name:"John",
//     age:20,
//     department:"CSE"
// };


// let{
//     name:n,
//     age:a,
//     department:d
// }=student;


// console.log(n)
// console.log(a)
// console.log(d)

// let {name,age,department}=student;
// console.log(name)
// console.log(age)
// console.log(department)


// let str=" Hello,World "
// console.log(str.length)
// let str1=str.trimEnd()
// console.log(str1.length)


// console.log(str.toUpperCase())
// console.log(str.toLowerCase())

// console.log(str.split(","))
// console.log(str.concat("welcome"))
// console.log("Mr".concat(str))

// console.log(str.lastIndexOf("o"))

// console.log(str.replace("Hello","Hi"))


var arr=[10,20,30,40,50]

// let res=[]
// for(var i=0;i<arr.length;i++)
// {
//     res.push(arr[i]*2)
// }
// console.log(res)

// var arr1=arr.map((e)=>{
//     return e*2;
// })
// console.log(arr1)



// let marks=[35,80,45,90,20]

// let passed=marks.filter((e)=>{
//     return e>50;
// })
// console.log(passed)


// let marks=[35,80,45,90,20];
// let total=0;
// for(let i=0;i<marks.length;i++)
// {
//     total=total+marks[i]    
// }

// console.log(total)

// var arr3=marks.reduce((total,e)=>{
//     console.log(total,e)
//     return total+e
// })
// console.log(marks)
// console.log(arr3)