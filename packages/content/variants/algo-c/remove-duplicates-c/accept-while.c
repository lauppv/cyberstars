#include <stdio.h>

static int v[20000];

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    int k = 0, i = 0;
    while (i < n) {
        v[k++] = v[i];
        int value = v[i];
        while (i < n && v[i] == value) i++;
    }
    printf("%d\n", k);
    for (int j = 0; j < k; j++) printf(j ? " %d" : "%d", v[j]);
    printf("\n");
    return 0;
}
