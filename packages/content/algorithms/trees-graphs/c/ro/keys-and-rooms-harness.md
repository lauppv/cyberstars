```c
#include <stdbool.h>
#include <stdio.h>

#define MAX_N 500

int n, m;
// vecini[u][0], ..., vecini[u][numar[u] - 1] sunt camerele ale caror chei sunt in camera u.
int vecini[MAX_N][MAX_N];
int numar[MAX_N];

#line 1 "main.c"
{{code: pot_deschide_toate}}

int main(void) {
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        vecini[u][numar[u]] = v;
        numar[u]++;
    }
    printf("%s\n", pot_deschide_toate() ? "true" : "false");
    return 0;
}
```
