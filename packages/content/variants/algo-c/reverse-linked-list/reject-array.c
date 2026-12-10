#include <stdio.h>

int main(void) {
    static int a[20000];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    for (int i = n - 1; i >= 0; i--) printf(i < n - 1 ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
