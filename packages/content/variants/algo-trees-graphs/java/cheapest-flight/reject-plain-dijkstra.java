import java.util.Arrays;
import java.util.PriorityQueue;

class Solution {
    // adj.get(u) lists {v, p} pairs: a flight from u to v that costs p.
    static int cheapestFlight(ArrayList<ArrayList<int[]>> adj, int s, int t, int k) {
        int[] cost = new int[adj.size()];
        Arrays.fill(cost, -1);
        cost[s] = 0;
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
        heap.add(new int[] {0, s});
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int d = top[0];
            int u = top[1];
            if (d > cost[u]) {
                continue;
            }
            for (int[] edge : adj.get(u)) {
                int v = edge[0];
                if (cost[v] == -1 || d + edge[1] < cost[v]) {
                    cost[v] = d + edge[1];
                    heap.add(new int[] {cost[v], v});
                }
            }
        }
        return cost[t];
    }
}
