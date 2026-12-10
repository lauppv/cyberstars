```c
#include <stdio.h>

#define MAX_N 500

int n, m;
// The flights from u go to adj[u][i] and cost price[u][i], for i from 0 to count[u] - 1.
int adj[MAX_N][MAX_N];
int price[MAX_N][MAX_N];
int count[MAX_N];

#line 1 "main.c"
{{code: cheapest_flight}}

int main(void) {
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v, p;
        scanf("%d %d %d", &u, &v, &p);
        adj[u][count[u]] = v;
        price[u][count[u]] = p;
        count[u]++;
    }
    int s, t, k;
    scanf("%d %d %d", &s, &t, &k);
    printf("%d\n", cheapest_flight(s, t, k));
    return 0;
}
```
