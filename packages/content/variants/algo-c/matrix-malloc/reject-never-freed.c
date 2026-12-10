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
    for (int j = 0; j < c; j++) {
        for (int i = r - 1; i >= 0; i--) printf(i ? "%d " : "%d", m[i][j]);
        printf("\n");
    }
    return 0;
}
