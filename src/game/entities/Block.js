export class Block {
  constructor(shape, color, id) {
    this.id = id || Date.now().toString();
    this.shape = shape || [];
    this.color = color || 0;
    this.position = { x: 0, y: 0 };
    this.isPlaced = false;
  }

  getWidth() {
    return this.shape[0]?.length || 0;
  }

  getHeight() {
    return this.shape.length;
  }

  getCells() {
    const cells = [];
    for (let row = 0; row < this.shape.length; row++) {
      for (let col = 0; col < this.shape[row].length; col++) {
        if (this.shape[row][col] === 1) {
          cells.push({
            row: row + this.position.y,
            col: col + this.position.x,
          });
        }
      }
    }
    return cells;
  }

  getLocalCells() {
    const cells = [];
    for (let row = 0; row < this.shape.length; row++) {
      for (let col = 0; col < this.shape[row].length; col++) {
        if (this.shape[row][col] === 1) {
          cells.push({ row, col });
        }
      }
    }
    return cells;
  }

  setPosition(x, y) {
    this.position.x = x;
    this.position.y = y;
  }

  clone() {
    const newBlock = new Block(
      this.shape.map((row) => [...row]),
      this.color,
      this.id + "_clone"
    );
    newBlock.position = { ...this.position };
    newBlock.isPlaced = this.isPlaced;
    return newBlock;
  }

  toJSON() {
    return {
      id: this.id,
      shape: this.shape,
      color: this.color,
      position: this.position,
      isPlaced: this.isPlaced,
    };
  }

  static fromJSON(data) {
    const block = new Block(data.shape, data.color, data.id);
    block.position = data.position || { x: 0, y: 0 };
    block.isPlaced = data.isPlaced || false;
    return block;
  }
}
