// export default class Cell {
class Cell {
   constructor(data) {
      this.id = data.x.toString() + "," + data.y.toString();
      this.x = data.x;
      this.y = data.y;
      this.size = data.size;
      this.type = data.type;
      this.realX = (data.x-1) * data.size;
      this.realY = (data.y-1) * data.size;
      this.pathData = {};
   }

   setColor(color) {
      this.color = color;
   }
}