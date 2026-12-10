class Solution {
    // grid[r][c] is the cell in row r, column c.
    static void fillLakes(char[][] grid) {
        int rows = grid.length;
        int cols = grid[0].length;
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        boolean[][] seen = new boolean[rows][cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] != '.' || seen[r][c]) {
                    continue;
                }
                seen[r][c] = true;
                ArrayList<int[]> group = new ArrayList<>();
                group.add(new int[] {r, c});
                for (int i = 0; i < group.size(); i++) {
                    int[] cell = group.get(i);
                    for (int k = 0; k < 4; k++) {
                        int nr = cell[0] + dr[k];
                        int nc = cell[1] + dc[k];
                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
                                && grid[nr][nc] == '.' && !seen[nr][nc]) {
                            seen[nr][nc] = true;
                            group.add(new int[] {nr, nc});
                        }
                    }
                }
                boolean touchesEdge = false;
                for (int[] cell : group) {
                    if (cell[0] == 0 || cell[0] == rows - 1 || cell[1] == 0 || cell[1] == cols - 1) {
                        touchesEdge = true;
                    }
                }
                if (!touchesEdge) {
                    for (int[] cell : group) {
                        grid[cell[0]][cell[1]] = '#';
                    }
                }
            }
        }
    }
}
