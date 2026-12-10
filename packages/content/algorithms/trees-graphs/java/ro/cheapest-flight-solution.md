```java
import java.util.Arrays;

class Solutie {
    // vecini.get(u) are perechi {v, pret}: un zbor din u in v care costa pret.
    static int celMaiIeftinZbor(ArrayList<ArrayList<int[]>> vecini, int s, int t, int k) {
        int n = vecini.size();
        int[] cost = new int[n];
        Arrays.fill(cost, -1);
        cost[s] = 0;
        for (int zbor = 0; zbor <= k; zbor++) {
            int[] costNou = cost.clone();
            for (int u = 0; u < n; u++) {
                if (cost[u] == -1) {
                    continue;
                }
                for (int[] muchie : vecini.get(u)) {
                    int v = muchie[0];
                    int pret = muchie[1];
                    if (costNou[v] == -1 || cost[u] + pret < costNou[v]) {
                        costNou[v] = cost[u] + pret;
                    }
                }
            }
            if (Arrays.equals(costNou, cost)) {
                break;
            }
            cost = costNou;
        }
        return cost[t];
    }
}
```
