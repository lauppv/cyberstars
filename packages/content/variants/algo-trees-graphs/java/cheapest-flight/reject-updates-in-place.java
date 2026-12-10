import java.util.Arrays;

class Solution {
    // adj.get(u) lists {v, p} pairs: a flight from u to v that costs p.
    static int cheapestFlight(ArrayList<ArrayList<int[]>> adj, int s, int t, int k) {
        int n = adj.size();
        int[] cost = new int[n];
        Arrays.fill(cost, -1);
        cost[s] = 0;
        for (int flight = 0; flight <= k; flight++) {
            for (int u = 0; u < n; u++) {
                if (cost[u] == -1) {
                    continue;
                }
                for (int[] edge : adj.get(u)) {
                    int v = edge[0];
                    if (cost[v] == -1 || cost[u] + edge[1] < cost[v]) {
                        cost[v] = cost[u] + edge[1];
                    }
                }
            }
        }
        return cost[t];
    }
}
