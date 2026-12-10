```c
#include <stdio.h>

#define MAX_N 500

int n, m;
// adj[u][0], ..., adj[u][count[u] - 1] are the neighbours of vertex u.
int adj[MAX_N][MAX_N];
int count[MAX_N];

#line 1 "main.c"
{{code: critical_links}}

int main(void) {
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        adj[u][count[u]] = v;
        count[u]++;
        adj[v][count[v]] = u;
        count[v]++;
    }
    int links[MAX_N][2];
    int size = critical_links(links);
    if (size == 0) {
        printf("-1\n");
        return 0;
    }
    for (int i = 0; i < size; i++) {
        int u = links[i][0] < links[i][1] ? links[i][0] : links[i][1];
        int v = links[i][0] < links[i][1] ? links[i][1] : links[i][0];
        int j = i;
        while (j > 0 && (links[j - 1][0] > u || (links[j - 1][0] == u && links[j - 1][1] > v))) {
            links[j][0] = links[j - 1][0];
            links[j][1] = links[j - 1][1];
            j--;
        }
        links[j][0] = u;
        links[j][1] = v;
    }
    for (int i = 0; i < size; i++) {
        printf("%d %d\n", links[i][0], links[i][1]);
    }
    return 0;
}
```
