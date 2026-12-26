"use strict";

export function saveVar(name, value) {
  if (localStorage.getItem(name) !== null) {
    localStorage.setItem(name, value);
  } else {
    console.log("unknown variable, try again");
  } 
}

export function saveData(keys, KPS, hammerBought, machineBought, bookBought, haystackAmount,
  farmerAmount, hackerAmount, AiAmount, casinoAmount, acceleratorBought, timeMachineBought, spaceshipBought) {
  localStorage.setItem("currency", keys);
  localStorage.setItem("kps", KPS);
  localStorage.setItem("hammerBought", hammerBought);
  localStorage.setItem("machineBought", machineBought);
  localStorage.setItem("bookBought", bookBought);
  localStorage.setItem("haystackAmount", haystackAmount);
  localStorage.setItem("farmerAmount", farmerAmount);
  localStorage.setItem("hackerAmount", hackerAmount);
  localStorage.setItem("AiAmount", AiAmount);
  localStorage.setItem("casinoAmount", casinoAmount);
  localStorage.setItem("acceleratorBought", acceleratorBought);
  localStorage.setItem("timeMachineBought", timeMachineBought);
  localStorage.setItem("spaceshipBought", spaceshipBought);
}

export function getData(name, output) {
  output = localStorage.getItem(name); 
  return output;
}
