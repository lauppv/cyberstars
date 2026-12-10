```c
#include <stdio.h>

#define MAX_N 500

int n, m;
// The roads at u go to adj[u][i] and cost weight[u][i], for i from 0 to count[u] - 1.
int adj[MAX_N][MAX_N];
int weight[MAX_N][MAX_N];
int count[MAX_N];

#line 1 "main.c"
{{code: connect_cities}}

int main(void) {
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v, c;
        scanf("%d %d %d", &u, &v, &c);
        adj[u][count[u]] = v;
        weight[u][count[u]] = c;
        count[u]++;
        adj[v][count[v]] = u;
        weight[v][count[v]] = c;
        count[v]++;
    }
    printf("%d\n", connect_cities());
    return 0;
}
```
