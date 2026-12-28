"use strict";
var finger1 = document.querySelector("#finger1");
var finger2 = document.querySelector("#finger2");
var eff1 = document.querySelector("#eff1");
var eff2 = document.querySelector("#eff2");
var thrifty = document.querySelector("#thrifty");
var luck = document.querySelector("#luck");

class Node {  
  constructor(obj, visible, children, parent) {
    this.obj = obj; 
    this.visible = visible;
    
    if (visible == "grid") {
      this.obj.style.display = "grid";
    } else {
      this.obj.style.display = "none";
    } 
    
    this.children = children;
    this.parent= parent;
  }
 
  public function checkVisibility() {
    if (this.parent.visible) {
      return true;
    } else {
      return false;
    }
  }
 
  public function toggleVisbility() {
    self.obj.style.display = "grid";
  }
}

let finger1Node = Node(finger1, "grid", [luck, finger2]);
let eff1Node = Node(eff1, "grid", [eff2, thrifty]);
let eff2Node = Node(eff2, "none");
