class Solution {
    // grid[r][c] is the cell in row r, column c.
    static void fillLakes(char[][] grid) {
        int rows = grid.length;
        int cols = grid[0].length;
        for (int r = 1; r < rows - 1; r++) {
            for (int c = 1; c < cols - 1; c++) {
                if (grid[r][c] == '.') {
                    grid[r][c] = '#';
                }
            }
        }
    }
}
