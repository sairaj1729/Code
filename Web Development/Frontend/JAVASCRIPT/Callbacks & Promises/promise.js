console.log('this is promise ');

let prom = new Promise((resolve, reject) => {
    console.log('promise is done');
    // resolve("resolved");
    reject('error');
});

prom.then((a) => {
    console.log(a);
})
prom.catch((arr) => {
    console.log(arr);
});