//sync
// console.log("Hello Students");
// console.log("Hi")
// console.log("How are you?")
// console.log("I am fine")


//async
// console.log("Hello Students");
// setTimeout(()=>{
//     console.log("hi")
// },[1]);
// console.log("How are you?");

//sync
// console.log("Hello Students");
// console.log("Hi")
// function getData(){
//     const data="hello";
//     console.log(data)
// }
// getData()
// console.log("I am fine")

//async
// console.log("Hello Students");
// console.log("Hi")
// async function getData(){
//        const data=await "hello";
//     console.log(data)
// }
// getData()
// console.log("I am fine")



//fecth-promise
//console.log(fetch("https://dummyjson.com/productsddff"));

// fetch("https://dummyjson.com/products")
// .then((res)=>{
//     return res.json();
// }).then((data)=>{
//     console.log(data)
// }).catch((err)=>{
//     console.log(err);
// })


//Why two .then() methods?

// Because there are two asynchronous operations:
// 1. Getting the response from the server.
// 2. Converting the response body into JSON.


// async function getData(){
//     const res=await fetch("https://dummyjson.com/products");
//     const data=await res.json();
//     console.log(data)
// }

// getData();



// async function getData()
// {
//     try{
//         const res=await fetch("https://dummyjson.com/productssdgf");
//         const data=await res.json();
//         console.log(data);
//     }catch(err){
//         console.log(err);
//     }
// }