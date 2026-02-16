console.log('hello from outside js');
let allTag = document.getElementsByTagName('h1');
// console.log(allTag.innerText);
for(let h1 of allTag){
    // console.log(h1);
    console.log(h1.innerText);
}

let hwId = document.getElementById('h11');
console.log(hwId.innerText);
hwId.innerText = 'hello to our worlds economic zone'