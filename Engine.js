// import GridManager from "./GridManager.js";
// import Painter from "./Painter.js";
// import Pathfinder from "./Pathfinder.js";

// export default class Engine {
class Engine {
   constructor(canvas, grid_cfg) {
      this.canvas = canvas;
      this.grid_cfg = grid_cfg;
      this.layer = this.prepareCanvas();
      this.painter = new Painter(this.layer);
      this.gridManager = new GridManager(this.grid_cfg);
      this.pathfinder = new Pathfinder(this.gridManager, this.painter);
      this.throttleList = {};
      this.initialize();
   }


   initialize() {
      setTimeout(() => {this.gridManager.grid;}, 100)

      this.registerMouseEvents();
      // this.registerMouseClick();
      this.createMaze();
      this.registerMovement();
   }


   registerMouseMove() {
      let currentCell = null;
      this.canvas.addEventListener('mousemove', (e) => {
         this.throttle(()=>{
            let newCell = this.getPointerCell(e);
            if (newCell !== currentCell) {
               this.painter.colorCell(newCell, "highlight");
               if (currentCell !== null) {
                  if (currentCell.type !== undefined) {
                     this.painter.colorCell(currentCell);
                  } else {
                     this.painter.clearCell(currentCell);
                  }
               }
               currentCell = newCell;
            }
         }, 33, e);
      });
   }


   registerMouseEvents() {
      this.canvas.addEventListener('click', (e) => {
         const cell = this.getPointerCell(e);
         console.log(cell);
      });
      
      let mousedown = false;
      let initialType, initialCell;
      this.canvas.addEventListener('mousedown', (e) => {
         mousedown = true;
         initialCell = this.getPointerCell(e);
         initialType = this.getPointerCell(e).type;
         this.flipCell(initialCell);
      });
      this.canvas.addEventListener('mousemove', (e) => {
         if (!mousedown) {return;}
         let hoveredCell;
         this.throttle(() => {
            if (initialType === "empty") {
               hoveredCell = this.getPointerCell(e);
               this.flipCell(hoveredCell, "wall");
            } else if (initialType === "wall") {
               hoveredCell = this.getPointerCell(e);
               this.flipCell(hoveredCell, "empty");
            }
         }, 5);
      });
      document.addEventListener('mouseup', (e) => {
         mousedown = false;
      });
   }

   flipCell(cell, forceType = undefined) {
      if (cell.type !== "wall" && (forceType === "wall" || forceType === undefined)) {
         this.gridManager.setWall(cell);
         this.painter.colorCell(cell);
      }
      else if (cell.type !== "empty" && (forceType === "empty" || forceType === undefined)) {
         this.gridManager.setEmpty(cell);
         this.painter.clearCell(cell);
      }
   }


   throttle(callback, duration, ...args) {
      if (this.throttleList[callback.name] === undefined) {
         this.throttleList[callback.name] = false;
      }
      if (this.throttleList[callback.name]) return;
      this.throttleList[callback.name] = true;
      setTimeout(() => this.throttleList[callback.name] = false, duration);

      // callback.apply(this, args); // this is better but much slower
      callback(args);
   }


   prepareCanvas() {
      const totalWidth = this.grid_cfg.gridWidth * this.grid_cfg.cellSize;
      const totalHeight = this.grid_cfg.gridHeight * this.grid_cfg.cellSize;
      this.canvas.width = totalWidth;
      this.canvas.height = totalHeight;
      return this.canvas.getContext("2d");
   }


   getPointerCell(e) {
      const x = e.pageX - e.target.offsetLeft; 
      const y = e.pageY - e.target.offsetTop; 
      return this.gridManager.getCell(...this.gridManager.coordToPos(x, y));
   }


   createMaze() {
      const mazeCells = this.gridManager.generateMaze(this.grid_cfg.wallDensity);
      mazeCells.walls.forEach(cell => {
         this.painter.colorCell(cell);
      });
      this.painter.colorCell(mazeCells.start);
      this.gridManager.startCell = mazeCells.start;
      this.gridManager.playerCell = mazeCells.start;
      this.painter.colorCell(mazeCells.exit);
      this.gridManager.exitCell = mazeCells.exit;
   }


   registerMovement() {
      document.addEventListener('keydown', (e) => {
         switch (e.key) {
            case "ArrowUp": this.movePlayer("up"); break;
            case "ArrowRight": this.movePlayer("right"); break;
            case "ArrowDown": this.movePlayer("down"); break;
            case "ArrowLeft": this.movePlayer("left"); break;
            case "Enter": this.pathfinder.findPath(this.gridManager.playerCell, this.gridManager.exitCell, "A*", true, true, true); break;
            case "Delete": this.pathfinder.findPath(this.gridManager.playerCell, this.gridManager.exitCell, "greedy", true, true, true); break;
         }
      })
   }


   movePlayer(direction) {
      if (!this.gridManager.playerCell) {return;}
      const player = this.gridManager.playerCell;
      let target;
      switch (direction) {
         case "up": target = this.gridManager.getCell(player.x, player.y-1); break;
         case "right": target = this.gridManager.getCell(player.x+1, player.y); break;
         case "down": target = this.gridManager.getCell(player.x, player.y+1); break;
         case "left": target = this.gridManager.getCell(player.x-1, player.y); break;
      }
      
      switch (target.type) {
         case "wall": 
         case "oob": 
            return;
         case "empty": 
            player.type = "empty";
            target.type = "player";
            this.gridManager.playerCell = target;
            this.painter.clearCell(player);
            this.painter.colorCell(target);
            break;
      }
   }
}
