import java.util.Arrays;
import java.util.PriorityQueue;

class Solution {
    // adj.get(u) lists {v, c} pairs: a road between u and v that costs c.
    static int connectCities(ArrayList<ArrayList<int[]>> adj) {
        int n = adj.size();
        int[] dist = new int[n];
        int[] road = new int[n];
        Arrays.fill(dist, -1);
        dist[0] = 0;
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
        heap.add(new int[] {0, 0});
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int d = top[0];
            int u = top[1];
            if (d > dist[u]) {
                continue;
            }
            for (int[] edge : adj.get(u)) {
                int v = edge[0];
                if (dist[v] == -1 || d + edge[1] < dist[v]) {
                    dist[v] = d + edge[1];
                    road[v] = edge[1];
                    heap.add(new int[] {dist[v], v});
                }
            }
        }
        int total = 0;
        for (int v = 0; v < n; v++) {
            if (dist[v] == -1) {
                return -1;
            }
            total += road[v];
        }
        return total;
    }
}
