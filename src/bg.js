"use strict";
var currencyDisplay = document.querySelector("#currency");
var keysPerSec = document.querySelector("#kps");
var clickerBuy = document.querySelector("#buy-clicker"); 

var currencyDisplay = document.querySelector("#currency");
var clickButton = document.querySelector("#click-button");
var keysPerSec = document.querySelector("#kps");
var clickerBuy = document.querySelector("#clicker");
var hammerBuy = document.querySelector("#hammer");
var buyBook = document.querySelector("#book");
var buyMachineElement = document.querySelector("#machine"); 
var upgradeTree = document.querySelector("#upgradeTree");  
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

import { currency, kps , incrementCurrency, incrementKPS, render, 
  hammerBought, machineBought, bookBought, factoryBought, haystackAmount, farmerAmount, hackerAmount, AiAmount, 
  uraniumBought, casinoAmount, nukeBought, acceleratorBought, spaceshipBought, timeMachineBought} from "./main.js";

export function visibilityChecks() {      
  visibleBookBuy(); 
  if (bookBought) {
    upgradeTree.style.display = "grid";
  } else {
    upgradeTree.style.display = "none";
  } 
  
  if (kps <= 0.1) {
    visibleClickerBuy(); 
  } if (!hammerBought) {
    visibleHammerBuy();
  } if (!machineBought) {
    visibleMachineBuy();
  } if (!factoryBought) {
    visibleFactoryBuy();
  } if (haystackAmount <= 0) {
    visibleHaystackBuy();
  } if (farmerAmount <= 0) {
    visibleFarmerBuy();
  } if (hackerAmount <= 0) {
    visibleHackerBuy();
  } if (AiAmount <= 0) {
    visibleAiBuy();
  } if (casinoAmount <= 0) {
    visibleCasinoBuy();
  } if (!uraniumBought) {
    visibleUranimBuy(); 
  } if (!nukeBought) {
    visibleNukeBuy();  
  } if (!spaceshipBought) {
    visibleSpaceshipBuy();
  } if (!acceleratorBought) {
    visibleAcceleratorBuy();
  } if (!timeMachineBought) {
    visibleTimeMachineBuy();
  } 
}

function calc() {
  incrementCurrency(kps / 2); 
}

function visibleClickerBuy() {  
  if (currency >= 10 || kps >= 0.1) { 
    clickerBuy.style.display = "grid"; 
  } else { 
    clickerBuy.style.display = "none";
  }  
}

function visibleHammerBuy() {
  if (currency >= 75) { 
    hammerBuy.style.display = "grid"; 
  } else { 
    hammerBuy.style.display = "none";
  }
}

function visibleMachineBuy() {
  if (currency >= 800) { 
    buyMachineElement.style.display = "grid"; 
  } else { 
    buyMachineElement.style.display = "none";
  } 
}

function visibleBookBuy() {
  if (bookBought) {
    buyBook.style.display = "none";
  } else if (currency >= 250 && !bookBought) { 
    buyBook.style.display = "grid"; 
  } else { 
    buyBook.style.display = "none";
  } 
}

function visibleFactoryBuy() {
  if (currency >= 3000) { 
    buyFactory.style.display = "grid"; 
  } else { 
    buyFactory.style.display = "none";
  } 
}

function visibleHaystackBuy() {
  if (currency >= 8000) { 
    buyHaystack.style.display = "grid"; 
  } else { 
    buyHaystack.style.display = "none";
  } 
}

function visibleFarmerBuy() {
  if (currency >= 8000 && haystackAmount >= 1) { 
    buyFarmer.style.display = "grid"; 
  } else { 
    buyFarmer.style.display = "none";
  } 
}

function visibleHackerBuy() {
  if (currency >= 25000) { 
    buyHacker.style.display = "grid"; 
  } else { 
    buyHacker.style.display = "none";
  } 
}

function visibleAiBuy() {
  if (currency >= 50000) { 
    buyAI.style.display = "grid"; 
  } else { 
    buyAI.style.display = "none";
  } 
}

function visibleCasinoBuy() {
  if (currency >= 300000) { 
    buyCasino.style.display = "grid"; 
  } else { 
    buyCasino.style.display = "none";
  } 
}

function visibleUranimBuy() {
  if (currency >= 80000000) { 
    buyUranium.style.display = "grid"; 
  } else { 
    buyUranium.style.display = "none";
  } 
}

function visibleNukeBuy() {
  if (currency >= 25000000 && uraniumBought) { 
    buyNuke.style.display = "grid"; 
  } else { 
    buyNuke.style.display = "none";
  } 
}

function visibleAcceleratorBuy() {
  if (currency >= 50000000) { 
    buyAccelerator.style.display = "grid"; 
  } else { 
    buyAccelerator.style.display = "none";
  } 
}

function visibleSpaceshipBuy() {
  if (currency >= 250000000) { 
    buySpaceship.style.display = "grid"; 
  } else { 
    buySpaceship.style.display = "none";
  } 
}

function visibleTimeMachineBuy() {
  if (currency >= 500000000) { 
    buyTimeMachine.style.display = "grid"; 
  } else { 
    buyTimeMachine.style.display = "none";
  } 
}

//TODO: add special calcs for farmer / haystack, and also for hacker / ai :)


setInterval(() => {
  calc();
  render();
}, 
  500);
