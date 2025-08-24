function Add() {
  const first = parseFloat(document.getElementById("first").value) || 0;
  const second = parseFloat(document.getElementById("second").value) || 0;
  document.getElementById("result").innerText = "Result :- " + (first + second);
}

function sub(){
    const first = parseFloat(document.getElementById("first").value) || 0
    const second = parseFloat(document.getElementById("second").value) || 0
    document.getElementById("result").innerText = "Result :- " + (first-second)
}



function multiply(){
    let first = parseFloat(document.getElementById("first").value)
let second = parseFloat(document.getElementById("second").value)
  let result = first * second
  document.getElementById("result").innerText = "Result :- "+ result
}