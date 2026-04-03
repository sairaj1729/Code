function getData(id, getNextData) {
    setTimeout(() => {
        console.log("data", id);
        if (getNextData) {
            getNextData();
        }
    }, 2000);
   
}

getData(1, () => {
    getData(2);
});
console.log('');
