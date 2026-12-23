"use strict";
export let currency = 0;
export let kps = 0;

export let hammerBought = false;
export let machineBought = false;
export let bookBought = false;
export let haystackAmount = 0;
export let farmerAmount = 0;
export let factoryBought = false;
export let hackerAmount = 0;
export let AiAmount = 0;
export let casinoAmount = 0;
export let uraniumBought = false;
export let nukeBought = false;
export let acceleratorBought = false;
export let spaceshipBought = false;
export let timeMachineBought = false;

export function incrementCurrency(num) {
  currency += num;
}

export function incrementKPS(num) {
  kps += num;
}

import { visibilityChecks } from "/src/bg.js";

var currencyDisplay = document.querySelector("#currency");
var clickButton = document.querySelector("#clickButton");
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

function buyItem(amount, itemCostVar, incrementK, incrementP, type) {  
  if (type == "sp") {
    if (currency >= amount) { 
      currency -= amount;  
      itemCostVar.textContent = (amount * incrementP).toFixed(0);    
    }
  } else {
    if (currency >= amount) { 
      currency -= amount; 
      kps += incrementK; 
      itemCostVar.textContent = (amount * incrementP).toFixed(0);    
    }  
  }  
  render();
  visibilityChecks();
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

//FIXME: the id reference is borked lol oopsie
function findButton(name, obj, button) { 
  for (let x = 0; x <= buyItems.length ;x ++) { 
    if (name == buyItems[x].id) { 
      button = buyItems[x].obj.querySelector('[id^="buy-"]'); 
      return button; 
    }    
  } 
}

/* TODO: make the buying system modular pleeease 
for (let x = 0; x >= buyItems.length; x++) {

}
*/

console.log(findButton(hammerBuy));

findButton("hammer", hammerBuy).addEventListener("click", function () {
  buyItem(findCost("hammer"), findCostSpan("hammer"), 2, 1.1); 
  hammerBought = true; 
});

clickerBuy.addEventListener("click", function () {
  buyItem(findCost("clicker"), findCostSpan("clicker"), 0.1, 1.1);  
});

buyMachineElement.addEventListener("click", function () {
  buyItem(findCost("machine"), findCostSpan("machine"), 5, 1.1); 
  machineBought = true;
});

buyBook.addEventListener("click", function () { 
  if (currency >= findCost("book")) {
    bookBought = true; 
    currency -= findCost("book"); 
  } 
  render();
  visibilityChecks();
});

buyFactory.addEventListener("click", function () {
  buyItem(findCost("factory"), findCostSpan("factory"), 10, 1.1); 
  factoryBought = true;
});

buyHaystack.addEventListener("click", function () {
  buyItem(findCost("haystack"), findCostSpan("haystack"), 0, 1.1, "sp");  
  haystackAmount += 1;
});

buyFarmer.addEventListener("click", function () {
  buyItem(findCost("farmer"), findCostSpan("farmer"), 0, 1.1, "sp");  
  farmerAmount += 1
});

buyUranium.addEventListener("click", function () {
  buyItem(findCost("uranium"), findCostSpan("uranium"), 10000, 1.1); 
  uraniumBought = true;
});

buyNuke.addEventListener("click", function () {
  buyItem(findCost("nuke"), findCostSpan("nuke"), 100000, 1.1); 
  uraniumBought = true;
});

buySpaceship.addEventListener("click", function () {
  buyItem(findCost("spaceship"), findCostSpan("spaceship"), 30000000, 1.1); 
  spaceshipBought = true;
});

buyAccelerator.addEventListener("click", function () {
  buyItem(findCost("accelerator"), findCostSpan("accelerator"), 1000000, 1.1); 
  acceleratorBought = true;
});

buyTimeMachine.addEventListener("click", function () {
  buyItem(findCost("time-machine"), findCostSpan("time-machine"), 5000000, 1.1); 
  timeMachineBought = true;
});

export function render() {
    currencyDisplay.textContent = String(Math.trunc(currency));
    keysPerSec.textContent = kps.toFixed(1); 
}

clickButton.addEventListener("click", function () {
    currency++; //TODO: update this with click strength updrades later
    render();
  visibilityChecks();
});


visibilityChecks();
render();
