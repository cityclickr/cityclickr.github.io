"use strict";
export let currency = 0;
export let kps = 0;
export let clickCost = 15;
export let hammerCost = 100;
export let machineCost = 1000;

export let hammerBought = false;
export let machineBought = false;

export function incrementCurrency(num) {
  currency += num;
}

export function incrementKPS(num) {
  kps += num;
}

import { visibilityChecks } from "/src/bg.js";

var currencyDisplay = document.querySelector("#currency");
var clickButton = document.querySelector("#click-button");
var keysPerSec = document.querySelector("#kps");
var clickerBuy = document.querySelector("#clicker");
var clickerCost = document.querySelector("#clickerCost");
var hammerBuy = document.querySelector("#hammer");
var hammerCostElement = document.querySelector("#hammer-cost");
var buyMachineElement = document.querySelector("#machine"); 
var machineCostElement = document.querySelector("#machine-cost");

if (!currencyDisplay || !clickButton) {
    throw new Error("Game elements are missing from index.html");
}

hammerBuy.addEventListener("click", function () {
  if (currency >= hammerCost) {
        currency -= hammerCost;
        kps += 2;
        hammerCost *= 1.25;  
        hammerBought = true;   
    }
    render();
  visibilityChecks();
});

clickerBuy.addEventListener("click", function () {
    if (currency >= clickCost) {
        currency -= clickCost;
        kps += 0.1;
        clickCost *= 1.25; 
    }
    render();
    visibilityChecks();
});

buyMachineElement.addEventListener("click", function () {
  if (currency >= machineCost) {
      currency -= machineCost;   
      machineCost *= 1.25;
      kps += 10;
      machineBought = true; 
  }
  render();
  visibilityChecks();
});

export function render() {
    currencyDisplay.textContent = String(Math.trunc(currency));
    keysPerSec.textContent = kps.toFixed(1);
    clickerCost.textContent = clickCost.toFixed(0);
    hammerCostElement.textContent = hammerCost.toFixed(0); 
    machineCostElement.textContent = machineCost.toFixed(0);
}

clickButton.addEventListener("click", function () {
    currency++; //TODO: update this with click strength updrades later
    render();
  visibilityChecks();
});


visibilityChecks();
render();
