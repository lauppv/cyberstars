class Solution {
    // grid[r][c] is the cell in row r, column c.
    static void flow(char[][] grid, boolean[][] sea, int r, int c) {
        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length) {
            return;
        }
        if (grid[r][c] != '.' || sea[r][c]) {
            return;
        }
        sea[r][c] = true;
        for (int dr = -1; dr <= 1; dr++) {
            for (int dc = -1; dc <= 1; dc++) {
                flow(grid, sea, r + dr, c + dc);
            }
        }
    }

    static void fillLakes(char[][] grid) {
        int rows = grid.length;
        int cols = grid[0].length;
        boolean[][] sea = new boolean[rows][cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (r == 0 || r == rows - 1 || c == 0 || c == cols - 1) {
                    flow(grid, sea, r, c);
                }
            }
        }
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == '.' && !sea[r][c]) {
                    grid[r][c] = '#';
                }
            }
        }
    }
}
