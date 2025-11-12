 
 let number = document.getElementById("number");
 let ayir = document.getElementById("ayir");
 let sub = document.getElementById("sub");
 let qowiw = document.getElementById("qowiw");

 let count = 0


 qowiw.addEventListener("click",() => {
    count++;
    number.textContent = count;
 })


 ayir.addEventListener("click",() => {
    count--;
    number.textContent = count
 })


 sub.addEventListener("click", () => {
    count = 0;
    number.textContent = count
 })

