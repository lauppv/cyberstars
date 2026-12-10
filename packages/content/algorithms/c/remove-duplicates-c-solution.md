```c
#include <stdio.h>

int main(void) {
    static int a[20000];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }

    // The first value is always kept. write = where the next new value goes.
    int write = 1;
    for (int read = 1; read < n; read++) {
        // A value different from the last one kept is a new value: move it to the front.
        if (a[read] != a[write - 1]) {
            a[write] = a[read];
            write++;
        }
    }

    printf("%d\n", write);
    for (int i = 0; i < write; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", a[i]);
    }
    printf("\n");
    return 0;
}
```
