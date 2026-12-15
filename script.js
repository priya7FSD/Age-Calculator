const userInput=document.getElementById("birthYear");
const calculateage=document.getElementById("inputage");
const result=document.getElementById("result");
const age=document.getElementById("age");
let currentYear=new Date().getFullYear();
calculateage.addEventListener("click",()=>{
  const birthyear=Number(userInput.value);
  if(birthyear<1000 ||birthyear>9999){
    age.textContent="enter a valid year";
    return;
  }
  const output=currentYear-birthyear;
  age.textContent=output;

});