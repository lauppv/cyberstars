class Solution {
    // grid[r][c] is the cell in row r, column c.
    static int largestIsland(char[][] grid) {
        int rows = grid.length;
        int cols = grid[0].length;
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        boolean[][] seen = new boolean[rows][cols];
        int largest = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] != '#' || seen[r][c]) {
                    continue;
                }
                int size = 0;
                ArrayDeque<int[]> stack = new ArrayDeque<>();
                stack.push(new int[] {r, c});
                while (!stack.isEmpty()) {
                    int[] cell = stack.pop();
                    seen[cell[0]][cell[1]] = true;
                    size++;
                    for (int k = 0; k < 4; k++) {
                        int nr = cell[0] + dr[k];
                        int nc = cell[1] + dc[k];
                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
                                && grid[nr][nc] == '#' && !seen[nr][nc]) {
                            stack.push(new int[] {nr, nc});
                        }
                    }
                }
                largest = Math.max(largest, size);
            }
        }
        return largest;
    }
}
