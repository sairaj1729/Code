function f1(){
    return new Promise((resolve,reject) =>{
        setTimeout(() => {
            console.log("Data1");
            resolve("Success");
        }, 4000);
    })
}
function f2(){
    return new Promise((resolve,reject) =>{
        setTimeout(() => {
            console.log("Data2");
            resolve("Success");
        }, 4000);
    })
}
console.log("Fetching data 1....")
f1().then(()=>{
    console.log("Fetching data 2....")
    f2().then(()=>{

    })
})