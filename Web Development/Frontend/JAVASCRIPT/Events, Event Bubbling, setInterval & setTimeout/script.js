let boxes=document.getElementsByClassName("box");
// let boxes=document.querySelector(".container").children
console.log(boxes);
function getRandomColor(){
    let val1,val2,val3;
    val1= Math.ceil(Math.random()*(255));
    val2= Math.ceil(Math.random()*(255));
    val3= Math.ceil(Math.random()*(255));
    return `rgb(${val1}, ${val2}, ${val3})`;
}


// Array.from(boxes).forEach(e=>{
//     // console.log(e)
//     e.style.backgroundColor=getRandomColor();
//     e.style.color=getRandomColor();
// })


let button=document.querySelector(".btn");
button.addEventListener("keydown", (k)=>{
    // console.log(k);
    Array.from(boxes).forEach(e=>{
        // console.log(e)
        e.style.backgroundColor=getRandomColor();
        e.style.color=getRandomColor();
    })

} )