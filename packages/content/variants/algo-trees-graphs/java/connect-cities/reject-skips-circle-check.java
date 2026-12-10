import java.util.Collections;

class Solution {
    // adj.get(u) lists {v, c} pairs: a road between u and v that costs c.
    static int connectCities(ArrayList<ArrayList<int[]>> adj) {
        int n = adj.size();
        ArrayList<Integer> costs = new ArrayList<>();
        for (int u = 0; u < n; u++) {
            for (int[] road : adj.get(u)) {
                if (u < road[0]) {
                    costs.add(road[1]);
                }
            }
        }
        if (costs.size() < n - 1) {
            return -1;
        }
        Collections.sort(costs);
        int total = 0;
        for (int i = 0; i < n - 1; i++) {
            total += costs.get(i);
        }
        return total;
    }
}
