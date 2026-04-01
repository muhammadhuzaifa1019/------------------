let products = [
  {
    id: 101,
    title: "Mobile",
    price: 500,
    colors: ["red", "black", "green", "black"],
  },
  {
    id: 102,
    title: "Laptop",
    price: 15000,
    colors: ["gold", "gray", "green"],
  },
  {
    id: 103,
    title: "Airpod",
    price: 300,
    colors: ["black", "red", "white"],
  },
];
let filteredArray = products.filter(products => products.colors.find(colors => colors == 'black'))
console.log(filteredArray);


// for (let i =0; i< products.colors.length; i++){
//     let isMark = false;
//     if(colors[i] === 'black'){
//     return isMark = true
   
//     }
// }
