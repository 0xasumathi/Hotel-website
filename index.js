//function calling task
// function addition(a,b){
    
//     console.log(a+b);

// }
// function subtract(a,b){
//     console.log(a-b);
// }
// function multiplication(a,b){
//     console.log(a*b);
// }
// function divide(a,b){
//     console.log(a/b);
// }
// addition(10,2);
// subtract(10,5);
// multiplication(23,2);
// divide(12,2);
//using filter task
// let arr = [
//     [1,2,3,4],
//     [1,2,3,4],
//     [1,2,3,4,5,6,7],
//     [1,2,3,4,5,6,7]
// ];
// let ans = arr.filter(item => item.length > 4);
// console.log(ans);

// let ans2 = arr.filter(item => item.length < 7);
// console.log(ans2);

// let ans3 = arr.filter(item => item[0] % 2 == 0);
// console.log(ans3);

// let ans4 = arr.filter(item => item[0] % 2 != 0);
// console.log(ans4);
//api task
const URL = "https://jsonplaceholder.typicode.com/users";
async function fetchData() {
    const res = await fetch(URL);
    const response = await res.json();
    console.log(response);
    const output = document.getElementById("api");
    output.innerHTML = "hello world";
    response.forEach(element => {
        console.log(element);
        output.append();
    });
}
const button = document.getElementById("button");
button.addEventListener("click", () => {
    fetchData();
});
//test