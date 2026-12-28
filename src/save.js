"use strict";

export function saveVar(name, value) {
  if (localStorage.getItem(name) !== null) {
    localStorage.setItem(name, value);
  } else {
    console.log("unknown variable, try again");
  } 
}

export function saveData(keys, KPS, hammerAmount, machineAmount, bookBought, haystackAmount,
  farmerAmount, hackerAmount, AiAmount, casinoAmount, cityAmount, acceleratorAmount, timeMachineAmount, spaceshipAmount) {
  localStorage.setItem("currency", keys);
  localStorage.setItem("kps", KPS);
  localStorage.setItem("hammerAmount", hammerAmount);
  localStorage.setItem("machineAmount", machineAmount);
  localStorage.setItem("bookBought", bookBought);
  localStorage.setItem("haystackAmount", haystackAmount);
  localStorage.setItem("farmerAmount", farmerAmount);
  localStorage.setItem("hackerAmount", hackerAmount);
  localStorage.setItem("AiAmount", AiAmount);
  localStorage.setItem("casinoAmount", casinoAmount);
  localStorage.setItem("cityAmount", cityAmount);
  localStorage.setItem("acceleratorAmount", acceleratorAmount);
  localStorage.setItem("timeMachineAmount", timeMachineAmount);
  localStorage.setItem("spaceshipAmount", spaceshipAmount);
}


export function getData(name, output) {
  output = localStorage.getItem(name); 
  return output;
}
