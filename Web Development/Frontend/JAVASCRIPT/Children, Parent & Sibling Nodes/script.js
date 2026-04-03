let b= document.getElementsByClassName("box")
console.log(b);
// b[2].style.backgroundColor ="red"

document.querySelectorAll(".box").forEach(element => {
    element.style.backgroundColor ="red"
});