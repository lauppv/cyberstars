#include <stdio.h>

int main(void) {
    static int m[100][100];
    int r, c;
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) scanf("%d", &m[i][j]);
    for (int j = 0; j < c; j++) {
        for (int i = r - 1; i >= 0; i--) printf(i ? "%d " : "%d", m[i][j]);
        printf("\n");
    }
    return 0;
}
