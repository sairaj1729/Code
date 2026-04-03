
        //   CALLBACK
// function getdata(id,getNextdata){
//     setTimeout(()=>{
//         console.log("data", id);
//         if (getNextdata) {

//             getNextdata()
//         }
//     },2000)
// }

// getdata(1,()=>{
//     getdata(2)
// });


        // PROMISES
// function getdata(id) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Data", id);
//             resolve("Success");
           
//         }, 4000);
//     })
// }

// getdata(1).then((res)=>{
//     return getdata(2)
// }).then((res)=>{
//     return getdata(3)
// }).then((res=>{
//     console.log(res);
    
// }))


        // ASYNC-AWAIT
function data(id){
    return new Promise((resolve,reject) =>{
        setTimeout(() => {
            console.log("Data", id );
            resolve("Success");
        }, 4000);
    })
}


async function getdata(){
    await data(1);
    await data(2);
    await data(3);
    await data(4);
} 
