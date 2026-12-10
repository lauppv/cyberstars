```java
class Solution {
    static int step;

    // adj.get(u) lists the neighbours of vertex u.
    static ArrayList<int[]> criticalLinks(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        // found[u] is the step at which the search first reaches u, -1 before that
        int[] found = new int[n];
        // low[u] is the earliest step that u and the vertices below it reach by one edge back up
        int[] low = new int[n];
        Arrays.fill(found, -1);
        ArrayList<int[]> links = new ArrayList<>();
        step = 0;
        visit(0, -1, adj, found, low, links);
        return links;
    }

    static void visit(int u, int parent, ArrayList<ArrayList<Integer>> adj,
            int[] found, int[] low, ArrayList<int[]> links) {
        found[u] = step;
        low[u] = step;
        step++;
        for (int v : adj.get(u)) {
            if (v == parent) {
                continue;
            }
            if (found[v] == -1) {
                visit(v, u, adj, found, low, links);
                low[u] = Math.min(low[u], low[v]);
                // nothing below v reaches above it, so u v is the only way in
                if (low[v] > found[u]) {
                    links.add(new int[] {u, v});
                }
            } else {
                low[u] = Math.min(low[u], found[v]);
            }
        }
    }
}
```
