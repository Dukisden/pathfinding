// export default class Painter {
class Painter {
   constructor(layer) {
      this.layer = layer;
      this.layer.lineJoin = "bevel";
      this.layer.lineWidth = 0.1;
      this.palette = {
         wall: "black",
         player: "blue",
         start: "green",
         exit: "red",
         highlight: "grey",
         default: "grey",
      }
   }


   drawGrid(grid) {
      grid.forEach(row => {
         row.forEach(cell => {
            this.drawCell(cell);
            // this.printCellId(cell);
         })
      });
   }


   drawCell(cell) {
      this.layer.strokeRect(cell.realX, cell.realY, cell.size, cell.size);
   }


   printCell(cell) {
      this.layer.font = "bold 10px sans-serif";
      this.layer.fillText(cell.content, cell.realX+cell.size/5, cell.realY+cell.size/1.5);
   }
   printCellId(cell) {
      this.layer.fillStyle = "black";
      this.layer.font = "7px sans-serif";
      this.layer.fillText(cell.id, cell.realX+cell.size/10, cell.realY+cell.size/2.5);
   }


   colorCell(cell, color = undefined) {
      if (color === undefined) {
         color = this.determineCellColor(cell);
      }
      this.layer.fillStyle = color;
      this.layer.beginPath();
      this.layer.roundRect(cell.realX, cell.realY, cell.size, cell.size, [4]);
      this.layer.fill();
      // this.layer.fillRect(cell.realX+1, cell.realY+1, cell.size-2, cell.size-2);
      // this.printCellId(cell);
   }


   clearCell(cell) {
      this.layer.clearRect(cell.realX, cell.realY, cell.size, cell.size);
      // this.layer.clearRect(cell.realX+1, cell.realY+1, cell.size-2, cell.size-2);
      // this.printCellId(cell);
   }

   
   determineCellColor(cell) {
      if (cell.type === undefined) {return this.palette.default;}
      else {
         if (this.palette[cell.type] !== undefined) {
            return this.palette[cell.type];
         } else {
            throw new Error("No match for cell type in palette");
         }
      }
   }
}