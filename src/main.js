"use strict";
export let currency = 0;
export let kps = 0;

export let clickerAmount = 0;
export let hammerAmount = 0;
export let machineAmount = 0;
export let bookBought = false;
export let haystackAmount = 0;
export let farmerAmount = 0;
export let factoryAmount = 0;
export let hackerAmount = 0;
export let AiAmount = 0;
export let casinoAmount = 0;
export let cityAmount = 0;
export let uraniumAmount = 0;
export let nukeAmount = 0;
export let acceleratorAmount = 0;
export let spaceshipAmount = 0;
export let timeMachineAmount = 0;

export function incrementCurrency(num) {
  currency += num;
}

export function incrementKPS(num) {
  kps += num;
}

import { visibilityChecks, kpsFromHacker, kpsFromFarmer, kpsFromCasino, changeCasinoRate, updateCasinoKPS } from "/src/bg.js";
import { saveVar, saveData, getData } from "/src/save.js";


if (!window.localStorage.getItem("isBetaExecuted")) {
  saveData(0, 0.0, 0, 0, false, 0,
  0, 0, 0, 0, 0, 0, 0, 0);
  window.localStorage.setItem("isBetaExecuted", true);
} else {
  currency = Number(getData("currency"));
  kps = Number(getData("kps"));
  hammerAmount = Number(getData("hammerAmount"));
  machineAmount = Number(getData("machineAmount"));
  bookBought = getData("bookBought") == true;
  haystackAmount = Number(getData("haystackAmount"));
  farmerAmount = Number(getData("farmerAmount"));
  cityAmount = Number(getData("cityAmount")); 
  hackerAmount = Number(getData("hackerAmount"));
  AiAmount = Number(getData("AiAmount"));
  acceleratorAmount = Number(getData("acceleratorAmount"));
  timeMachineAmount = Number(getData("timeMachineAmount"));
  spaceshipAmount = Number(getData("spaceshipAmount"));
}

var currencyDisplay = document.querySelector("#currency");
var clickButton = document.querySelector("#citykey");
var keysPerSec = document.querySelector("#kps");
var clickerBuy = document.querySelector("#clicker");
var hammerBuy = document.querySelector("#hammer");
var buyMachineElement = document.querySelector("#machine");  
var buyFactory = document.querySelector("#factory");
var buyHaystack = document.querySelector("#haystack");
var buyFarmer = document.querySelector("#farmer");
var buyHacker = document.querySelector("#hacker");
var buyAI = document.querySelector("#ai");
var buyCasino = document.querySelector("#casino");
var buyUranium = document.querySelector("#uranium");
var buyNuke = document.querySelector("#nuke");
var buyAccelerator = document.querySelector("#accelerator");
var buySpaceship = document.querySelector("#spaceship");
var buyTimeMachine = document.querySelector("#time-machine");
var buyBook = document.querySelector("#book");

var buySection = document.querySelector("#buyMenu");
var buyItems = buySection.querySelectorAll(".container");

function buyItem(startAmount, amount, itemCostVar, incrementK, incrementP, type) {  
  if (type == "sp") {
    if (currency >= amount) { 
      currency -= amount; 
      startAmount += 1;
      itemCostVar.textContent = findNewPrice(amount, startAmount);    
    }
  } else {
    if (currency >= amount) { 
      currency -= amount; 
      kps += incrementK; 
      startAmount += 1; 
      itemCostVar.textContent = findNewPrice(amount, startAmount);    
    }  
  }  
  render();
  visibilityChecks();
}

function findNewPrice(cost, amount) {
  return Number(cost * Math.pow(1.1, amount)).toFixed(0); 
}

function findCost(name, itemCost) {   
  for (let x = 0; x <= buyItems.length ;x ++) { 
    if (name == buyItems[x].id) { 
      itemCost = buyItems[x].querySelector('[id$="-cost"]'); 
      return Number(itemCost.textContent.trim()); 
    }    
  } 
}

function findCostSpan(name, itemCost) {   
  for (let x = 0; x <= buyItems.length ;x ++) { 
    if (name == buyItems[x].id) { 
      itemCost = buyItems[x].querySelector('[id$="-cost"]'); 
      return itemCost; 
    }    
  } 
}

function findButton(name, button) { 
  for (let x = 0; x <= buyItems.length ;x ++) { 
    if (name == buyItems[x].id) { 
      button = buyItems[x].querySelector('[id^="buy-"]'); 
      return button; 
    }    
  } 
}

findButton("hammer").addEventListener("click", function () {
  buyItem(hammerAmount, findCost("hammer"), findCostSpan("hammer"), 2, 1.1); 
});

findButton("clicker").addEventListener("click", function () {
  buyItem(clickerAmount, findCost("clicker"), findCostSpan("clicker"), 0.1, 1.1);   
});

findButton("machine").addEventListener("click", function () {
  buyItem(machineAmount, findCost("machine"), findCostSpan("machine"), 5, 1.1);  
});

findButton("book").addEventListener("click", function () { 
  if (currency >= findCost("book")) {
    bookBought = true; 
    currency -= findCost("book"); 
  } 
  render();
  visibilityChecks();
});

findButton("factory").addEventListener("click", function () {
  buyItem(factoryAmount, findCost("factory"), findCostSpan("factory"), 10, 1.1);  
});

findButton("haystack").addEventListener("click", function () {
  buyItem(haystackAmount, findCost("haystack"), findCostSpan("haystack"), 0, 1.1, "sp");   
  haystackAmount += 1;
});

findButton("farmer").addEventListener("click", function () {
  buyItem(farmerAmount, findCost("farmer"), findCostSpan("farmer"), 0, 1.1, "sp");   
  farmerAmount += 1;
});

findButton("hacker").addEventListener("click", function () {
  buyItem(hackerAmount, findCost("hacker"), findCostSpan("hacker"), 0, 1.1, "sp");   
  hackerAmount += 1;
});

findButton("ai").addEventListener("click", function () {
  buyItem(AiAmount, findCost("ai"), findCostSpan("ai"), 0, 1.1, "sp");  
  AiAmount += 1;
});

findButton("casino").addEventListener("click", function () {
  buyItem(casinoAmount, findCost("casino"), findCostSpan("casino"), 0, 1.1, "sp");
  updateCasinoKPS(changeCasinoRate()); 
  casinoAmount += 1;
});

findButton("city").addEventListener("click", function () {
  buyItem(cityAmount, findCost("city"), findCostSpan("city"), 1000, 1.1);   
});

findButton("uranium").addEventListener("click", function () {
  buyItem(uraniumAmount, findCost("uranium"), findCostSpan("uranium"), 10000, 1.1);  
});

findButton("nuke").addEventListener("click", function () {
  buyItem(nukeAmount, findCost("nuke"), findCostSpan("nuke"), 100000, 1.1);  
});

findButton("spaceship").addEventListener("click", function () {
  buyItem(spaceshipAmount, findCost("spaceship"), findCostSpan("spaceship"), 30000000, 1.1);  
});

findButton("accelerator").addEventListener("click", function () {
  buyItem(acceleratorAmount, findCost("accelerator"), findCostSpan("accelerator"), 1000000, 1.1);  
});

findButton("time-machine").addEventListener("click", function () {
  buyItem(timeMachineAmount, findCost("time-machine"), findCostSpan("time-machine"), 5000000, 1.1);  
});

export function render() {
    currencyDisplay.textContent = String(Math.trunc(currency));
    keysPerSec.textContent = Number(kps + kpsFromHacker + kpsFromFarmer + kpsFromCasino).toFixed(1); 
    visibilityChecks();
}

clickButton.addEventListener("click", function () {
    currency++; //TODO: update this with click strength updrades later
    render(); 
});


visibilityChecks();
render();
