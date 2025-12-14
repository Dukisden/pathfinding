// export default class Pathfinder {
   class Pathfinder {
      /**
       * @param {GridManager} gridManager 
       * @param {Painter} painter 
       */
      constructor(gridManager, painter) {
         this.gridManager = gridManager;
         this.painter = painter;
         this.perf = 0;
      }
   
      findPath(startCell, targetCell, algorithm = "A*", doDiagonals = true, avoidCorners = true, draw = false) {
         if (draw) {
            for (let i = 0; i < this.gridManager.emptyCells.length; i++) {
               const cell = this.gridManager.emptyCells[i];
               this.painter.clearCell(cell);
            }
         }
         const weight = Number(document.getElementById('weight').value);
         const drawDelay = Number(document.getElementById('delay').value);
         doDiagonals = document.getElementById('diagonals').checked;

         const ms = performance.now();
         console.time("pathfinding " + algorithm);

         const cellsToCheck = [];
         const cellsToCheckDictionary = {}; // separate dictionary to efficiently check a cell's presence
         const closedCells = {};
         const path = [];
         let currentCell = startCell;
   
         startCell.pathData.gcost = 0;
         closedCells[currentCell.id] = startCell;
   
         let loop = 0;
         pathfinding: while (currentCell.id !== targetCell.id && loop++ < 100000) {
            // 5-10% run time
            const adjacentCells = this.gridManager.getAdjacentCells(currentCell, doDiagonals);
            //
            
            for (let i = 0; i < adjacentCells.length; i++) {
               // 5-10% run time
               const cell = adjacentCells[i];
               if (closedCells[cell.id] !== undefined) {continue;}
               if (this.isObstacle(cell)) {continue;}
               //
               
               // 5-10% run time
               if (doDiagonals && avoidCorners && i%2===0) { // diagonal indices should be even as per getAdjacentCells
                  let y = i ? i : adjacentCells.length;
                  if (this.isObstacle(adjacentCells[y-1]) || this.isObstacle(adjacentCells[i+1])) {
                     continue;
                  }
               }
               //
               
               // 10-15% run time
               if (cellsToCheckDictionary[cell.id] === undefined) { // first time seeing cell during this pathfinding
                  cell.pathData = {};
                  cellsToCheckDictionary[cell.id] = cell;
                  cellsToCheck.push(cell);
               }
               //
               
               // 10-15% run time
               let gcost = this.determineGcost(currentCell, cell);
               if (cell.pathData.gcost === undefined || gcost < cell.pathData.gcost) {
                  cell.pathData.parent = currentCell; // refresh parent if current cell makes a better path
               }
               cell.pathData.hcost = this.distance(targetCell, cell)*weight; // distance from target cell
               cell.pathData.gcost = gcost; // cumulative distance from starting point
               cell.pathData.fcost = cell.pathData.gcost + cell.pathData.hcost;
               //
               
            }

            // 20-60% run time
            const bestCell = cellsToCheck.splice(this.findBestCellIndex(cellsToCheck, algorithm), 1)[0];
            if (bestCell == undefined) {throw new Error("No path to target");}
            delete cellsToCheckDictionary[bestCell.id];
            closedCells[bestCell.id] = bestCell;
            currentCell = bestCell;
            //
         }
         
         // retrace path
         let failsafe = 0;
         while (currentCell.id != startCell.id && failsafe++ < 1000) {
            currentCell = currentCell.pathData.parent;
            path.push(currentCell);
         }
         path.reverse();
            
         console.timeEnd("pathfinding " + algorithm);
         // console.log(this.perf);
         console.log("done in "+ loop +" steps, path length: "+ path.length);
         document.getElementById('stats').innerText = `done in ${Math.round(performance.now() - ms)} ms, ${loop} steps, path length: ${path.length}`;
            
         // drawing
         let id = window.setTimeout(function() {}, 0);
         while (id--) {
            window.clearTimeout(id); // will do nothing if no timeout with id is present
         }
         let i = 0, u = 0;
         for (const id in closedCells) {
            if (Object.hasOwnProperty.call(closedCells, id)) {
               const cell = closedCells[id];
               i++;
               if (cell.type === "empty") {setTimeout(() => this.painter.colorCell(cell, "cornflowerblue"), i*drawDelay)};
            }
         }
         for (u = 0; u < path.length; u++) {
            const cell = path[u];
            if (cell.type === "empty") {setTimeout(() => this.painter.colorCell(cell, "lightblue"), i*drawDelay+u*(drawDelay/5))};
         }
      }


      /**
       * A* returns the index of cell with the lowest F cost. In case of equality, returns the cell with the lowest H cost.
       * Greedy returns the index of cell with the lowest H cost
       * @param {Array<Cell>} cells
       * @param {('A*'|'greedy')} algorithm 
       * @returns {integer} index
       */
      findBestCellIndex(cells, algorithm) {
         // const perf = performance.now();
         let index, lowestValue = 999999;
         for (let i = 0; i < cells.length; i++) {
            const cell = cells[i];
            if (algorithm === "A*") {
               if (cell.pathData.fcost < lowestValue) {
                  lowestValue = cell.pathData.fcost;
                  index = i;
               } else if (cell.pathData.fcost === lowestValue) {
                  if (cell.pathData.hcost < cells[index].pathData.hcost) {
                     index = i;
                  }
               }
            } else if (algorithm === "greedy") {
               if (cell.pathData.hcost < lowestValue) {
                  lowestValue = cell.pathData.hcost;
                  index = i;
               }
            }
         }
         // this.perf += (performance.now() - perf);
         return index;
      }

      /**
       * G cost is current local cell's g cost + the distance between it and a tested cell.
       * It represents the distance from the starting point, i.e. the number of cells between a cell and the starting cell.
       * @param {Cell} localCell 
       * @param {Cell} adjacentCell 
       * @returns 
       */
      determineGcost(localCell, adjacentCell) {
         // If one of the cell has no gcost, give it one.
         // Else, determine wether the local cell makes a better path that previously.
         if (localCell.pathData.gcost === undefined) {
            let result = this.distance(localCell, startCell);
            return result;
         } else {
            let newDistance = localCell.pathData.gcost + this.distance(localCell, adjacentCell);
            if (adjacentCell.pathData.gcost === undefined || newDistance < adjacentCell.pathData.gcost) {
               return newDistance;
            } else {
               return adjacentCell.pathData.gcost;
            }
         }
      }


      isObstacle(cell) {
         let result = true;
         switch (cell.type) {
            case "wall": break;
            case "oob": break;
            default: result = false; break;
         }
         return result;
      }


      /**
       * Distance takes diagonals into account at 1.4 times the cost. Multiplied by 10 to get integer.
       */
      distance(p1, p2) {
         const distX = Math.abs(p1.x - p2.x);
         const distY = Math.abs(p1.y - p2.y);
         if (distX < distY) {return 14*distX + 10*(distY - distX);}
         else {return 14*distY + 10*(distX - distY);}
      }
   }