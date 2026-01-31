const display= document.getElementById("display");

function appendToDisplay(input){
  const display = document.getElementById("display");

  //if display is 0

  if(display.value === "0")display.value = input === "0" ? "0" : input;
  else display.value += input;

  }



function clearDisplay(){
document.getElementById("display").value="0";

}

 function calculate(){
  try{
    
      //eval(evaluate)
display.value= eval(display.value);
  }
catch(error){
  display.value = "error";
}
 }