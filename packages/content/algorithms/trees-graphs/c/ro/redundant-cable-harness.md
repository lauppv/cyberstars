```c
#include <stdio.h>

#define MAX_N 500

int n, m;
// cabluri[i][0] si cabluri[i][1] sunt turnurile cablului de pe linia i.
int cabluri[MAX_N][2];

#line 1 "main.c"
{{code: cablul_in_plus}}

int main(void) {
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        scanf("%d %d", &cabluri[i][0], &cabluri[i][1]);
    }
    int i = cablul_in_plus();
    printf("%d %d\n", cabluri[i][0], cabluri[i][1]);
    return 0;
}
```
