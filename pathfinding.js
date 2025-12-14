"use strict";
// import Engine from "./Engine.js";

document.addEventListener('DOMContentLoaded', function() {
   const canvas = document.getElementById('pathfinding');
   const grid_cfg = {
      "gridWidth" : Number(document.getElementById('width').value),
      "gridHeight" : Number(document.getElementById('height').value),
      "cellSize" : Number(document.getElementById('size').value),
      "wallDensity" : Number(document.getElementById('wall-density').value),
   };
   const engine = new Engine(canvas, grid_cfg);
});
