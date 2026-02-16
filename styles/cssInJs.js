

let mains = document.querySelectorAll('main');
// console.log(mains);
// for(let main of mains){
//     // console.log(main);
//     main.style.backgroundColor = 'gray';
//     main.style.borderRadius = '10px';
//     main.style.padding = '10px';
//     main.style.marginBottom = '20px'
// }

for(let main1 of mains){
    main1.classList.add('mainJs');
}

// create new element and append it into a parent element

// create new child 1
let newChild = document.createElement('p');
newChild.innerText = 'I love Bangladesh.'

// find parent div where we put newChild 2
let mainDiv = document.getElementById('header'); // working
// let mainDiv = document.getElementsByClassName('mainTag'); // not working
// let mainDiv = document.getElementsByTagName('mainTag'); // not working

// append new child in main div 3
mainDiv.appendChild(newChild);