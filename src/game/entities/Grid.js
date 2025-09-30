import { GAME_CONFIG } from "../constants/gameConfig";

export class Grid {
  constructor(size = GAME_CONFIG.gridSize) {
    this.size = size;
    this.cells = this.initializeGrid();
  }

  initializeGrid() {
    return Array(this.size)
      .fill(null)
      .map(() => Array(this.size).fill(null));
  }

  clear() {
    this.cells = this.initializeGrid();
  }

  getCell(row, col) {
    if (this.isValidPosition(row, col)) {
      return this.cells[row][col];
    }
    return null;
  }

  setCell(row, col, value) {
    if (this.isValidPosition(row, col)) {
      this.cells[row][col] = value;
      return true;
    }
    return false;
  }

  isValidPosition(row, col) {
    return row >= 0 && row < this.size && col >= 0 && col < this.size;
  }

  isCellEmpty(row, col) {
    return this.isValidPosition(row, col) && this.cells[row][col] === null;
  }

  isCellFilled(row, col) {
    return this.isValidPosition(row, col) && this.cells[row][col] !== null;
  }

  isRowComplete(row) {
    if (row < 0 || row >= this.size) return false;
    return this.cells[row].every((cell) => cell !== null);
  }

  isColumnComplete(col) {
    if (col < 0 || col >= this.size) return false;
    return this.cells.every((row) => row[col] !== null);
  }

  getCompleteRows() {
    const completeRows = [];
    for (let row = 0; row < this.size; row++) {
      if (this.isRowComplete(row)) {
        completeRows.push(row);
      }
    }
    return completeRows;
  }

  getCompleteColumns() {
    const completeCols = [];
    for (let col = 0; col < this.size; col++) {
      if (this.isColumnComplete(col)) {
        completeCols.push(col);
      }
    }
    return completeCols;
  }

  clearRow(row) {
    if (row >= 0 && row < this.size) {
      for (let col = 0; col < this.size; col++) {
        this.cells[row][col] = null;
      }
    }
  }

  clearColumn(col) {
    if (col >= 0 && col < this.size) {
      for (let row = 0; row < this.size; row++) {
        this.cells[row][col] = null;
      }
    }
  }

  clearCompleteLines() {
    const completeRows = this.getCompleteRows();
    const completeCols = this.getCompleteColumns();

    completeRows.forEach((row) => this.clearRow(row));
    completeCols.forEach((col) => this.clearColumn(col));

    return {
      rows: completeRows,
      cols: completeCols,
      total: completeRows.length + completeCols.length,
    };
  }

  canPlaceBlock(block, startRow, startCol) {
    if (!block || !block.shape) return false;

    for (let row = 0; row < block.shape.length; row++) {
      for (let col = 0; col < block.shape[row].length; col++) {
        if (block.shape[row][col] === 1) {
          const gridRow = startRow + row;
          const gridCol = startCol + col;

          if (
            !this.isValidPosition(gridRow, gridCol) ||
            !this.isCellEmpty(gridRow, gridCol)
          ) {
            return false;
          }
        }
      }
    }

    return true;
  }

  placeBlock(block, startRow, startCol) {
    if (!this.canPlaceBlock(block, startRow, startCol)) {
      return false;
    }

    for (let row = 0; row < block.shape.length; row++) {
      for (let col = 0; col < block.shape[row].length; col++) {
        if (block.shape[row][col] === 1) {
          const gridRow = startRow + row;
          const gridCol = startCol + col;
          this.setCell(gridRow, gridCol, block.color);
        }
      }
    }

    return true;
  }

  getEmptyCells() {
    const emptyCells = [];
    for (let row = 0; row < this.size; row++) {
      for (let col = 0; col < this.size; col++) {
        if (this.isCellEmpty(row, col)) {
          emptyCells.push({ row, col });
        }
      }
    }
    return emptyCells;
  }

  getFilledCells() {
    const filledCells = [];
    for (let row = 0; row < this.size; row++) {
      for (let col = 0; col < this.size; col++) {
        if (this.isCellFilled(row, col)) {
          filledCells.push({ row, col, color: this.cells[row][col] });
        }
      }
    }
    return filledCells;
  }

  isEmpty() {
    return this.getEmptyCells().length === this.size * this.size;
  }

  isFull() {
    return this.getEmptyCells().length === 0;
  }

  clone() {
    const newGrid = new Grid(this.size);
    newGrid.cells = this.cells.map((row) => [...row]);
    return newGrid;
  }

  toArray() {
    return this.cells.map((row) => [...row]);
  }

  fromArray(array) {
    if (
      array &&
      array.length === this.size &&
      array[0] &&
      array[0].length === this.size
    ) {
      this.cells = array.map((row) => [...row]);
      return true;
    }
    return false;
  }

  toString() {
    return this.cells
      .map((row) => row.map((cell) => (cell === null ? "." : "X")).join(" "))
      .join("\n");
  }
}
