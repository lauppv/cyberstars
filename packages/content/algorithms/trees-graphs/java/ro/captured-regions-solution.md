```java
import java.util.ArrayDeque;

class Solutie {
    // grila[r][c] e celula de pe randul r, coloana c.
    static void umpleLacurile(char[][] grila) {
        int randuri = grila.length;
        int coloane = grila[0].length;
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        boolean[][] mare = new boolean[randuri][coloane];
        ArrayDeque<int[]> coada = new ArrayDeque<>();
        // marea pleaca din fiecare celula de apa de pe margine
        for (int r = 0; r < randuri; r++) {
            for (int c = 0; c < coloane; c++) {
                boolean peMargine = r == 0 || r == randuri - 1 || c == 0 || c == coloane - 1;
                if (peMargine && grila[r][c] == '.') {
                    mare[r][c] = true;
                    coada.add(new int[] {r, c});
                }
            }
        }
        while (!coada.isEmpty()) {
            int[] celula = coada.remove();
            for (int k = 0; k < 4; k++) {
                int nr = celula[0] + dr[k];
                int nc = celula[1] + dc[k];
                if (nr >= 0 && nr < randuri && nc >= 0 && nc < coloane
                        && grila[nr][nc] == '.' && !mare[nr][nc]) {
                    mare[nr][nc] = true;
                    coada.add(new int[] {nr, nc});
                }
            }
        }
        for (int r = 0; r < randuri; r++) {
            for (int c = 0; c < coloane; c++) {
                if (grila[r][c] == '.' && !mare[r][c]) {
                    grila[r][c] = '#';
                }
            }
        }
    }
}
```
