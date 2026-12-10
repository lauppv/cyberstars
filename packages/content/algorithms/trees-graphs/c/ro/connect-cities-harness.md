```c
#include <stdio.h>

#define MAX_N 500

int n, m;
// Drumurile din u merg la vecini[u][i] si costa costuri[u][i], pentru i de la 0 la numar[u] - 1.
int vecini[MAX_N][MAX_N];
int costuri[MAX_N][MAX_N];
int numar[MAX_N];

#line 1 "main.c"
{{code: leaga_orasele}}

int main(void) {
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v, cost;
        scanf("%d %d %d", &u, &v, &cost);
        vecini[u][numar[u]] = v;
        costuri[u][numar[u]] = cost;
        numar[u]++;
        vecini[v][numar[v]] = u;
        costuri[v][numar[v]] = cost;
        numar[v]++;
    }
    printf("%d\n", leaga_orasele());
    return 0;
}
```
