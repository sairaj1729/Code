// code 1
const t1=performance.now();
for (let i = 1; i <=100; i++) {
    const p=document.createElement('p');
    p.textContent="This is para" + i;
    document.body.appendChild(p);
}
const t2=performance.now();
console.log('Time for code 1 is'+ (t2-t1) );

// code 2
const t3=performance.now();
const div=document.createElement('div');
for (let i = 1; i <=100; i++) {
    const p=document.createElement('p');
    p.textContent="This is para" + i;
    div.appendChild(p);
}
document.body.appendChild(div);
const t4=performance.now();
console.log('Time for code 2 is'+ (t4-t3) );

// best way

const t5=performance.now();
let fragment=document.createDocumentFragment();
for (let i = 1; i <=100; i++) {
    let p=document.createElement('p');
    p.textContent="This is para" + i;
    // no reflow no repair
    fragment.appendChild(p);
}
document.body.appendChild(fragment);
const t6=performance.now();
console.log('Time for code 3 is'+ (t6-t5) );

