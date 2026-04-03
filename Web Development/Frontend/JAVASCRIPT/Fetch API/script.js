const URL="https://cat-fact.herokuapp.com/facts";
let para=document.querySelector("#fact");
let btn=document.querySelector("#btn");

const getFacts= async ()=>{
    
    let response=await fetch(URL);
    console.log(response);
    let fact=  await response.json();
    console.log(fact[1].text)
    let random= Math.floor(Math.random() * 5) 
    para.innerText=fact[random].text;  
}
btn.addEventListener("click", getFacts);

// function getFacts(){
//     fetch(URL)
//     .then((Response)=>{
//         return Response.json();
//     }).then((fact)=>{
//         para.innerText=fact[Math.floor(Math.random() * 5)].text;
//     });
// }
// btn.addEventListener("click", getFacts);

// const URL="https://api.thecatapi.com/v1/images/search";
// let cat=document.querySelector("#cat");
// let btn=document.querySelector("#btn");


// const getImg= async ()=>{
    
//     let response=await fetch(URL);
//     console.log(response);
//     let img=  await response.json();
//     console.log(img[0])
//     cat.src=img[0].url
//     // cat.width=img[0].width
//     // cat.height=img[0].height
    
   
// }
// btn.addEventListener("click", getImg);


async function getData() {
    let response=await fetch("https://jsonplaceholder.typicode.com/todos/1");
    let data=await response.json();
    console.log(data)
}