import java.util.Arrays;

class Solution {
    // adj.get(u) lists {v, p} pairs: a flight from u to v that costs p.
    static int cheapestFlight(ArrayList<ArrayList<int[]>> adj, int s, int t, int k) {
        int n = adj.size();
        int[] cost = new int[n];
        Arrays.fill(cost, -1);
        cost[s] = 0;
        ArrayList<Integer> changed = new ArrayList<>();
        changed.add(s);
        for (int flight = 0; flight <= k; flight++) {
            int[] newCost = cost.clone();
            for (int u : changed) {
                for (int[] edge : adj.get(u)) {
                    int v = edge[0];
                    if (newCost[v] == -1 || cost[u] + edge[1] < newCost[v]) {
                        newCost[v] = cost[u] + edge[1];
                    }
                }
            }
            changed = new ArrayList<>();
            for (int v = 0; v < n; v++) {
                if (newCost[v] != cost[v]) {
                    changed.add(v);
                }
            }
            cost = newCost;
        }
        return cost[t];
    }
}
