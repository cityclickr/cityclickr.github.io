"use strict";
var currencyDisplay = document.querySelector("#currency");
var keysPerSec = document.querySelector("#kps");
var clickerBuy = document.querySelector("#buy-clicker"); 

var currencyDisplay = document.querySelector("#currency");
var clickButton = document.querySelector("#citykey");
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
var buyCity = document.querySelector("#city");
var buyUranium = document.querySelector("#uranium");
var buyNuke = document.querySelector("#nuke");
var buyAccelerator = document.querySelector("#accelerator");
var buySpaceship = document.querySelector("#spaceship");
var buyTimeMachine = document.querySelector("#time-machine");
var philosophy = document.querySelector("#philosophy");

export var kpsFromHacker = 0; 
export var kpsFromFarmer = 0;
export var kpsFromCasino = 0;

import { currency, kps, incrementCurrency, incrementKPS, render,
  clickerAmount, hammerAmount, machineAmount, bookBought, factoryAmount, haystackAmount, farmerAmount, hackerAmount, AiAmount,
  uraniumAmount, casinoAmount, cityAmount, nukeAmount, acceleratorAmount, spaceshipAmount, timeMachineAmount } from "/src/main.js";

import { saveVar, saveData, getData } from "/src/save.js";

export function visibilityChecks() {      
  philosophy.style.display = "none"; 
  visibleBookBuy(); 
  if (bookBought) {
    upgradeTree.style.display = "grid";
  } else {
    upgradeTree.style.display = "none";
  } 
   
  visibleClickerBuy();  
  visibleMachineBuy(); 
  visibleHaystackBuy(); 
  visibleFarmerBuy(); 
  visibleHackerBuy(); 
  visibleCasinoBuy(); 
  visibleCityBuy(); 
  visibleNukeBuy();   
  visibleSpaceshipBuy(); 
}

export function updateCasinoKPS(num) {
  kpsFromCasino = num;
}

export function changeCasinoRate(casinoOutput) {
  casinoOutput = Number((Math.random() * 1000) * casinoAmount); 
  return casinoOutput; 
}

function calc() {
  kpsFromHacker = Number((hackerAmount * 100) * (AiAmount * 1.2) + (hackerAmount / 1) * 100);  
  kpsFromFarmer = 35 * (farmerAmount + haystackAmount);   
  incrementCurrency((kpsFromHacker + kpsFromFarmer + kpsFromCasino)/ 2); 
  incrementCurrency(kps / 2);  
}

function visibleClickerBuy() {  
  if (currency >= 10 || clickerAmount >= 1) { 
    clickerBuy.style.display = "grid"; 
    hammerBuy.style.display = "grid"; 
  } else { 
    clickerBuy.style.display = "none";
    hammerBuy.style.display = "none"; 
  }  
}

function visibleMachineBuy() {
  if (currency >= 800 || machineAmount >= 1 || factoryAmount >= 1) { 
    buyMachineElement.style.display = "grid"; 
    buyFactory.style.display = "grid"; 
  } else { 
    buyMachineElement.style.display = "none";
    buyFactory.style.display = "none"; 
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

function visibleHaystackBuy() {
  if (currency >= 8000 || haystackAmount >= 1) { 
    buyHaystack.style.display = "grid"; 
  } else { 
    buyHaystack.style.display = "none";
  } 
}

function visibleFarmerBuy() {
  if (haystackAmount >= 1) {  
    buyFarmer.style.display = "grid"; 
  } else {  
    buyFarmer.style.display = "none";
  } 
}

function visibleHackerBuy() {
  if (currency >= 25000 || hackerAmount >= 1 || AiAmount >= 1) { 
    buyHacker.style.display = "grid"; 
    buyAI.style.display = "grid"; 
  } else { 
    buyHacker.style.display = "none";
    buyAI.style.display = "none"; 
  } 
}

function visibleCasinoBuy() {
  if (currency >= 300000 || casinoAmount >= 1 || uraniumAmount >= 1) { 
    buyCasino.style.display = "grid"; 
    buyUranium.style.display = "grid"; 
  } else { 
    buyCasino.style.display = "none";
    buyUranium.style.display = "none"; 
  } 
}

function visibleCityBuy() {
  if (currency >= 800000) { 
    buyCity.style.display = "grid";  
  } else { 
    buyCity.style.display = "none"; 
  } 
}

function visibleNukeBuy() {
  if (currency >= 25000000 || nukeAmount >= 1 || acceleratorAmount >= 1) { 
    if (uraniumAmount >= 1) {
      buyNuke.style.display = "grid";
    }  
    buyAccelerator.style.display = "grid"; 
  } else { 
    buyNuke.style.display = "none";
    buyAccelerator.style.display = "none"; 
  } 
}

function visibleSpaceshipBuy() {
  if (currency >= 50000000 || timeMachineAmount >= 1 || spaceshipAmount >= 1) { 
    buyTimeMachine.style.display = "grid"; 
    buySpaceship.style.display = "grid"; 
  } else { 
    buyTimeMachine.style.display = "none";
    buySpaceship.style.display = "none"; 
  } 
}

setInterval(() => {
 changeCasinoRate(changeCasinoRate) 
},
 300000);

setInterval(() => {
  calc();
  render(); 
  visibilityChecks();
  saveData(currency, kps, hammerAmount, machineAmount, bookBought, haystackAmount,
  farmerAmount, hackerAmount, AiAmount, casinoAmount, cityAmount, acceleratorAmount, timeMachineAmount, spaceshipAmount)
}, 
  500);
