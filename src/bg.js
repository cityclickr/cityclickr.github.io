"use strict";
var currencyDisplay = document.querySelector("#currency");
var keysPerSec = document.querySelector("#kps");
var clickerBuy = document.querySelector("#buy-clicker"); 

var currencyDisplay = document.querySelector("#currency");
var clickButton = document.querySelector("#click-button");
var keysPerSec = document.querySelector("#kps");
var clickerBuy = document.querySelector("#clicker");
var clickerCost = document.querySelector("#clickerCost");
var hammerBuy = document.querySelector("#hammer");
var hammerCostElement = document.querySelector("#hammer-cost");
var buyMachineElement = document.querySelector("#machine"); 
var machineCostElement = document.querySelector("#machine-cost");

import { currency, kps , incrementCurrency, incrementKPS, render, hammerBought, machineBought } from "./main.js";

export function visibilityChecks() {
    if (kps < 0.1) {
      visibleClickerBuy(); 
    }
    if (!hammerBought) {
      visibleHammerBuy();
    }
    if (!machineBought) {
      visibleMachineBuy();
    }
}

function calc() {
  incrementCurrency(kps); 
}

function visibleClickerBuy() {  
  if (currency >= 10) { 
    clickerBuy.style.display = "grid"; 
  } else { 
    clickerBuy.style.display = "none";
  }  
}

function visibleHammerBuy() {
  if (currency >= 10) { 
    hammerBuy.style.display = "grid"; 
  } else { 
    hammerBuy.style.display = "none";
  }
}

function visibleMachineBuy() {
  if (currency >= 10) { 
    buyMachineElement.style.display = "grid"; 
  } else { 
    buyMachineElement.style.display = "none";
  } 
}

setInterval(() => {
  calc();
  render();
}, 
  1000);
