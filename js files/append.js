// console.log('append')

// 1. find parent div
let mainContain = document.getElementById('mainContain');

// 2. create first child
let newP = document.createElement('p');
newP.innerText = 'welcome to my world'

// 2.1 create multi label child
let newSpan = document.createElement('span');
newSpan.innerText = 'this is new span text'
// 2.1.1 append to relative parent
newP.appendChild(newSpan);

// 2.2 create new child in multi label
let newUl = document.createElement('ul');

// 2.2.1 create li under ul
let newLi1 = document.createElement('li');
newLi1.innerText = 'apple';

let newLi2 = document.createElement('li');
newLi2.innerText = 'orange';

let newLi3 = document.createElement('li');
newLi3.innerText = 'mango'

// 2.2.1.1 append all li to ul
newUl.appendChild(newLi1);
newUl.appendChild(newLi2);
newUl.appendChild(newLi3);

// 2.2.3 append ul to p
newP.appendChild(newUl);

// 3. append child in parent div
mainContain.appendChild(newP);



// easy way to append child by using HTML and back-tick

let newDiv = document.createElement('div');

newDiv.innerHTML = `
<h1> My new div </h1>
<h2> Read more about our blog</h2>
<p> lorem ipsum 200 </p>
<ol>
    <li>bangla</li>
    <li>english</li>
    <li>math</li>
    <li>biology</li>
    <li>ict</li>
</ol>
`
mainContain.appendChild(newDiv);