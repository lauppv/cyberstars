class Solution {
    // grid[r][c] is the cell in row r, column c.
    static int sink(char[][] grid, int r, int c) {
        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] != '#') {
            return 0;
        }
        grid[r][c] = '.';
        int size = 1;
        size += sink(grid, r - 1, c);
        size += sink(grid, r + 1, c);
        size += sink(grid, r, c - 1);
        size += sink(grid, r, c + 1);
        return size;
    }

    static int largestIsland(char[][] grid) {
        int largest = 0;
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[0].length; c++) {
                if (grid[r][c] == '#') {
                    largest = Math.max(largest, sink(grid, r, c));
                }
            }
        }
        return largest;
    }
}
