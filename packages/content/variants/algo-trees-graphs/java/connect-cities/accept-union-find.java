class Solution {
    // adj.get(u) lists {v, c} pairs: a road between u and v that costs c.
    static int find(int[] parent, int v) {
        while (parent[v] != v) {
            parent[v] = parent[parent[v]];
            v = parent[v];
        }
        return v;
    }

    static int connectCities(ArrayList<ArrayList<int[]>> adj) {
        int n = adj.size();
        ArrayList<int[]> roads = new ArrayList<>();
        for (int u = 0; u < n; u++) {
            for (int[] road : adj.get(u)) {
                if (u < road[0]) {
                    roads.add(new int[] {road[1], u, road[0]});
                }
            }
        }
        roads.sort((a, b) -> a[0] - b[0]);
        int[] parent = new int[n];
        for (int v = 0; v < n; v++) {
            parent[v] = v;
        }
        int total = 0;
        int built = 0;
        for (int[] road : roads) {
            int a = find(parent, road[1]);
            int b = find(parent, road[2]);
            if (a != b) {
                parent[a] = b;
                total += road[0];
                built++;
            }
        }
        if (built < n - 1) {
            return -1;
        }
        return total;
    }
}
