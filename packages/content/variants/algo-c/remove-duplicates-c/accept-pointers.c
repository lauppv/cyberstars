#include <stdio.h>

int unique(int *a, int n) {
    int *keep = a;
    for (int *p = a + 1; p < a + n; p++) {
        if (*p != *keep) *++keep = *p;
    }
    return (int)(keep - a) + 1;
}

int main(void) {
    static int a[20000];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", a + i);
    int k = unique(a, n);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%d%c", a[i], i + 1 < k ? ' ' : '\n');
    return 0;
}
