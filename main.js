const menus = document.getElementById("menus");

const btnburger = document.getElementById("btnburger");

btnburger.addEventListener("click", ()=>{
menus.classList.toggle("open")
});

menus.querySelectorAll("a").forEach(link =>{
link.addEventListener("click", ()=>{
  menus.classList.remove("open")
});
});


// slidling images

const heroImage = document.getElementById("heroImage");

const images = [
  "https://i.pinimg.com/1200x/15/c0/e4/15c0e449c63994685dbd067993eed8c8.jpg",

  "https://i.pinimg.com/736x/0e/41/87/0e4187a7d8d2bb7044d5590e591e3cff.jpg",

  "https://i.pinimg.com/1200x/c6/17/c3/c617c3726aa607afdfcc736c7b5b6e3c.jpg",


  "https://i.pinimg.com/736x/82/51/4e/82514e8c058fda2a5df1249ff0ded777.jpg"
];

let index = 0

setInterval(()=>{
  index++;
  if(index >= images.length){
    index = 0;
  }
  heroImage.src = images[index]
}, 5000);


// practice
const user ={
"name":"Wiah",
"age": 2,
"County": "Liberia"
};

const userdata = JSON.stringify(user, userdata);
localStorage.setItem("user", userdata);

localStorage.setItem(user); //to store data on website
localStorage.getItem(user); // to retrived data from website
localStorage.removeItem(user); // to clear data
localStorage.parsal(user);


// we use the strignify to convert to json
const items={
  "dell":"version-one",
  "hp":"version-2",
};

const itemsneed = JSON.stringify(items);
const parsal = JSON.parse(items);

// promises, three states of promises
// 1. pending 2. resolve 3. reject

const payPromise = new Promise((resolve, reject) =>{
  let payPromise = true;
  if(payPromise){
    resolve("payment was sucessful!")
  } else{
    reject("payment fail!")
  }
});

// let domostrate promises using the restaurant example. 

const firstPromise = new Promise((resolve, reject) => {
  let completePromise = true;
  if(completePromise){
    resolve("delivery my promise");
  } else{
    reject("Unfortunately, not suceed.")
  }
});