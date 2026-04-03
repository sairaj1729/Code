const BASE_URL= "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";


const dropdowns= document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromCurr= document.querySelector(".from select");
const toCurr= document.querySelector(".to select");
const msg =document.querySelector(".msg");

for (let select of dropdowns){
for (const currCode in countryList){

    let newOption= document.createElement("option");
    newOption.innerHTML=currCode;
    newOption.value=currCode;
    if (select.name === "from" && currCode === "USD") {
        newOption.selected = "selected";
        } else if (select.name === "to" && currCode ==="INR") {
        newOption.selected = "selected";
        }
    select.append(newOption);
}
    select.addEventListener("change", (evt)=>{
        updateFlag(evt.target);
    })
}

const updateFlag=(element)=>{
    // console.log(element)
    let currCode= element.value
//  console.log(currCode);
let countryCode= countryList[currCode];
 let newSrc=`https://flagsapi.com/${countryCode}/flat/64`
 
let img= element.parentElement.querySelector("img");
  img.src= newSrc;
}
const exchangeRate= async ()=>{
    let amt= document.querySelector(".amount input");
    let amtVal= amt.value;
    // console.log(amtVal)
    if(amtVal<=0 || amtVal==""){
        amtVal=1;
        amt.value="1";
    }
    console.log(fromCurr.value , toCurr.value);
    
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
   
    let response= await fetch(URL);
   

    let data= await response.json();
    // console.log(data);
    let rate = data[toCurr.value.toLowerCase()];
    // console.log(rate)

    let finalAmount=amtVal*rate;

    msg.innerText= `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
}


btn.addEventListener("click", async (evt) => {
   
    evt.preventDefault();
    exchangeRate();

    
    
});

window.addEventListener("load", ()=>{
    exchangeRate();
})


