```c
#include <stdio.h>

#define MAX_N 500

int n, m;
// cables[i][0] and cables[i][1] are the towers of the cable on line i.
int cables[MAX_N][2];

#line 1 "main.c"
{{code: extra_cable}}

int main(void) {
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        scanf("%d %d", &cables[i][0], &cables[i][1]);
    }
    int i = extra_cable();
    printf("%d %d\n", cables[i][0], cables[i][1]);
    return 0;
}
```
