#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int r, c;
    scanf("%d %d", &r, &c);
    int **m = malloc(r * sizeof(int *));
    for (int i = 0; i < r; i++) {
        m[i] = malloc(c * sizeof(int));
        for (int j = 0; j < c; j++) scanf("%d", &m[i][j]);
    }
    for (int j = c - 1; j >= 0; j--) {
        for (int i = 0; i < r; i++) printf(i ? " %d" : "%d", m[i][j]);
        printf("\n");
    }
    for (int i = 0; i < r; i++) free(m[i]);
    free(m);
    return 0;
}
