```c
#include <stdio.h>

#define MAX_N 500

int n, m;
// vecini[u][0], ..., vecini[u][numar[u] - 1] sunt vecinii nodului u.
int vecini[MAX_N][MAX_N];
int numar[MAX_N];

#line 1 "main.c"
{{code: legaturi_critice}}

int main(void) {
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        vecini[u][numar[u]] = v;
        numar[u]++;
        vecini[v][numar[v]] = u;
        numar[v]++;
    }
    int legaturi[MAX_N][2];
    int marime = legaturi_critice(legaturi);
    if (marime == 0) {
        printf("-1\n");
        return 0;
    }
    for (int i = 0; i < marime; i++) {
        int u = legaturi[i][0] < legaturi[i][1] ? legaturi[i][0] : legaturi[i][1];
        int v = legaturi[i][0] < legaturi[i][1] ? legaturi[i][1] : legaturi[i][0];
        int j = i;
        while (j > 0 && (legaturi[j - 1][0] > u || (legaturi[j - 1][0] == u && legaturi[j - 1][1] > v))) {
            legaturi[j][0] = legaturi[j - 1][0];
            legaturi[j][1] = legaturi[j - 1][1];
            j--;
        }
        legaturi[j][0] = u;
        legaturi[j][1] = v;
    }
    for (int i = 0; i < marime; i++) {
        printf("%d %d\n", legaturi[i][0], legaturi[i][1]);
    }
    return 0;
}
```
