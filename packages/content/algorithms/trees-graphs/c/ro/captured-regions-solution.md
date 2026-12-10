```c
#include <stdbool.h>

void umple_lacurile(void) {
    static int coada[MAX_LATURA * MAX_LATURA][2];
    bool mare[MAX_LATURA][MAX_LATURA] = {{false}};
    int dr[] = {-1, 1, 0, 0};
    int dc[] = {0, 0, -1, 1};
    int inceput = 0;
    int sfarsit = 0;
    // marea pleaca din fiecare celula de apa de pe margine
    for (int r = 0; r < randuri; r++) {
        for (int c = 0; c < coloane; c++) {
            bool pe_margine = r == 0 || r == randuri - 1 || c == 0 || c == coloane - 1;
            if (pe_margine && grila[r][c] == '.') {
                mare[r][c] = true;
                coada[sfarsit][0] = r;
                coada[sfarsit][1] = c;
                sfarsit++;
            }
        }
    }
    while (inceput < sfarsit) {
        int cr = coada[inceput][0];
        int cc = coada[inceput][1];
        inceput++;
        for (int k = 0; k < 4; k++) {
            int nr = cr + dr[k];
            int nc = cc + dc[k];
            if (nr >= 0 && nr < randuri && nc >= 0 && nc < coloane
                    && grila[nr][nc] == '.' && !mare[nr][nc]) {
                mare[nr][nc] = true;
                coada[sfarsit][0] = nr;
                coada[sfarsit][1] = nc;
                sfarsit++;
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
```
