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
var philosophy = document.querySelector("#philosophy");

export var kpsFromHacker = 0; 
export var kpsFromFarmer = 0;
export var kpsFromCasino = 0;

import { currency, kps , incrementCurrency, incrementKPS, render, 
  hammerBought, machineBought, bookBought, factoryBought, haystackAmount, farmerAmount, hackerAmount, AiAmount, 
  uraniumBought, casinoAmount, nukeBought, acceleratorBought, spaceshipBought, timeMachineBought} from "./main.js";

export function visibilityChecks() {      
  philosophy.style.display = "none"; 
  visibleBookBuy(); 
  if (bookBought) {
    upgradeTree.style.display = "grid";
  } else {
    upgradeTree.style.display = "none";
  } 
  
  if (kps <= 0.1) {
    visibleClickerBuy(); 
  } if (!machineBought) {
    visibleMachineBuy();
  } if (haystackAmount <= 0) {
    visibleHaystackBuy();
  } if (farmerAmount <= 0) {
    visibleFarmerBuy();
  } if (hackerAmount <= 0) {
    visibleHackerBuy();
  } if (casinoAmount <= 0) {
    visibleCasinoBuy();
  } if (!nukeBought) {
    visibleNukeBuy();  
  } if (!spaceshipBought) {
    visibleSpaceshipBuy();
  } 
}

export function updateCasinoKPS(num) {
  kpsFromCasino = num;
}

export function changeCasinoRate(casinoRate) {
  casinoRate = Number((Math.random() * 1000) * casinoAmount); 
  return casinoRate; 
}

function calc() {
  kpsFromHacker = Number((hackerAmount * 100) * (((AiAmount / 1)) * 1.2));  
  kpsFromFarmer = (haystackAmount + farmerAmount) * 10;   
  incrementCurrency(kpsFromHacker + kpsFromFarmer + kpsFromCasino/ 2); 
  incrementCurrency(kps / 2);  
}

function visibleClickerBuy() {  
  if (currency >= 10 || kps >= 0.1) { 
    clickerBuy.style.display = "grid"; 
    hammerBuy.style.display = "grid"; 
  } else { 
    clickerBuy.style.display = "none";
    hammerBuy.style.display = "none"; 
  }  
}

function visibleMachineBuy() {
  if (currency >= 800) { 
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
  if (currency >= 8000) { 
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
  if (currency >= 25000) { 
    buyHacker.style.display = "grid"; 
    buyAI.style.display = "grid"; 
  } else { 
    buyHacker.style.display = "none";
    buyAI.style.display = "none"; 
  } 
}

function visibleCasinoBuy() {
  if (currency >= 300000) { 
    buyCasino.style.display = "grid"; 
    buyUranium.style.display = "grid"; 
  } else { 
    buyCasino.style.display = "none";
    buyUranium.style.display = "none"; 
  } 
}

function visibleNukeBuy() {
  if (currency >= 25000000 ) { 
    if (uraniumBought) {
      buyNuke.style.display = "grid";
    }  
    buyAccelerator.style.display = "grid"; 
  } else { 
    buyNuke.style.display = "none";
    buyAccelerator.style.display = "none"; 
  } 
}

function visibleSpaceshipBuy() {
  if (currency >= 50000000) { 
    buyTimeMachine.style.display = "grid"; 
    buySpaceship.style.display = "grid"; 
  } else { 
    buyTimeMachine.style.display = "none";
    buySpaceship.style.display = "none"; 
  } 
}

//TODO: add special calcs for farmer / haystack, and also for hacker / ai :)

setInterval(() => {
  casinoRate = changeCasinoRate();
},
 300000);

setInterval(() => {
  calc();
  render();
}, 
  500);
