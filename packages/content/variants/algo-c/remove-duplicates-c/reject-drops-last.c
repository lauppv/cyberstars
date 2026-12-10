#include <stdio.h>

int main(void) {
    static int a[20000];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int write = 1;
    for (int read = 1; read < n - 1; read++) {
        if (a[read] != a[write - 1]) a[write++] = a[read];
    }
    printf("%d\n", write);
    for (int i = 0; i < write; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}
