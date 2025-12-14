// import Cell from "./Cell.js";

// export default class GridManager {
class GridManager {
   constructor(cfg) {
      this.grid = [undefined];
      this.emptyCells = [];

      for (const property in cfg) {
         if (Object.hasOwnProperty.call(cfg, property)) {
            this[property] = cfg[property];
         }
      }

      this.generateGrid();
   }
   
   generateGrid() {
      for (let y = 1; y < this.gridHeight+1; y++) {
         let row = [undefined];
         for (let x = 1; x < this.gridWidth+1; x++) {
            let cell = new Cell({
               "x": x,
               "y": y,
               "size": this.cellSize,
               "type": "empty",
            });
            row.push(cell);
            this.emptyCells.push(cell);
         }
         this.grid.push(row);
      }
   }


   coordToPos(canvasX, canvasY) {
      let posX = Math.ceil(parseInt(canvasX) / this.cellSize);
      let posY = Math.ceil(parseInt(canvasY) / this.cellSize);
      return [posX, posY];
   }


   getCell(x, y) { // x(row) and y(column) need inversion because grid is generated column first and i don't like it
      try { // invalid y throws an error, invalid x returns undefined
         return this.grid[y][x] ?? {type: "oob"}; 
      } catch (error) {
         return {type: "oob"};
      }
      // return this.grid[y] ? this.grid[y][x] ?? {type:"oob"} : {type:"oob"}; // cool but less efficient one-liner
   }


   cellType(x, y) {
      try {
         return this.grid[y][x].type ?? "oob";
      } catch (error) {
         return "oob";
      }
   }


   generateMaze(density) {
      density = density ? density : 3;
      const startCell = this.generateStartingCell();
      const exitCell = this.generateExitCell();
      const walls = [];
      for (let i = 0; i < (this.gridWidth*this.gridHeight)/density; i++) {
         const targetCell = this.getEmptyCell();
         if (undefined !== targetCell) {
            targetCell.type = "wall";
            walls.push(targetCell);
         }
      }
      return {"walls": walls, "start": startCell, "exit": exitCell};
   }


   generateStartingCell() {
      const id = Math.round(this.gridWidth/2+1).toString() + "," + (this.gridHeight-4).toString();
      const cell = this.getEmptyCell(id);
      cell.type = "start";
      return cell;
   }


   generateExitCell() {
      const id = Math.round(this.gridWidth/2-2).toString() + "," + "3";
      const cell = this.getEmptyCell(id);
      cell.type = "exit";
      return cell;
   }

   // 
   /**
    * returns a specified cell, or a random cell
    */
   getEmptyCell(id = undefined) {
      let index;
      if (id !== undefined) {
         for (let i = 0; i < this.emptyCells.length; i++) {
            const cell = this.emptyCells[i];
            if (cell.id === id) {
               index = i;
            }
         }
         if (!index) {throw new Error('Empty Cell not found.');}
      } else {
         index = Math.floor(Math.random()*this.emptyCells.length);
      }
      return this.emptyCells.splice(index, 1)[0];
   }


   /**
    * Return array is ordered clockwise, starting from top-left
    */
   getAdjacentCells(cell, doDiagonals = false) {
      let cells = [];
      if (doDiagonals) {cells.push(this.getCell(cell.x-1, cell.y-1));} // up-left
      cells.push(this.getCell(cell.x, cell.y-1)); // up
      if (doDiagonals) {cells.push(this.getCell(cell.x+1, cell.y-1));} // up-right
      cells.push(this.getCell(cell.x+1, cell.y)); // right
      if (doDiagonals) {cells.push(this.getCell(cell.x+1, cell.y+1));} // down-right
      cells.push(this.getCell(cell.x, cell.y+1)); // down
      if (doDiagonals) {cells.push(this.getCell(cell.x-1, cell.y+1));} // down-left
      cells.push(this.getCell(cell.x-1, cell.y)); // left
      return cells;
   }


   setWall(cell) {
      cell.type = "wall";
      let index;
      let length = this.emptyCells.length;
      if (cell.y > length/2) {
         for (let i = length; i > 0; i--) {
            const emptyCell = this.emptyCells[i];
            if (emptyCell.id === cell.id) {
               index = i;
               break;
            }
         }
      } else {
         for (let i = 0; i < length; i++) {
            const emptyCell = this.emptyCells[i];
            if (emptyCell.id === cell.id) {
               index = i;
               break;
            }
         }
      }
      return this.emptyCells.splice(index, 1);
   }


   setEmpty(cell) {
      cell.type = "empty";
      this.emptyCells.push(cell);
   }
}
