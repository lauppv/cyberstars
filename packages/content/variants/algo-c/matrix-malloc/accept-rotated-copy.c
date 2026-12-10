#include <stdio.h>
#include <stdlib.h>

int **make(int r, int c) {
    int **m = malloc(r * sizeof *m);
    for (int i = 0; i < r; i++) m[i] = malloc(c * sizeof **m);
    return m;
}

void destroy(int **m, int r) {
    for (int i = 0; i < r; i++) free(m[i]);
    free(m);
}

int main(void) {
    int r, c;
    scanf("%d %d", &r, &c);
    int **a = make(r, c);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) scanf("%d", &a[i][j]);
    int **b = make(c, r);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) b[j][r - 1 - i] = a[i][j];
    for (int i = 0; i < c; i++) {
        for (int j = 0; j < r; j++) printf(j ? " %d" : "%d", b[i][j]);
        printf("\n");
    }
    destroy(a, r);
    destroy(b, c);
    return 0;
}
