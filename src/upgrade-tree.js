"use strict";
class Tree {  
  constructor(visible, children, parent) {
    this.visible = visible;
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
    self.style.display = "grid";
  }
}
