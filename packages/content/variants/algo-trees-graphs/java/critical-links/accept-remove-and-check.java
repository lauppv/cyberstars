class Solution {
    // can u reach v without the link u v
    static boolean stillLinked(ArrayList<ArrayList<Integer>> adj, int u, int v) {
        boolean[] seen = new boolean[adj.size()];
        seen[u] = true;
        ArrayDeque<Integer> queue = new ArrayDeque<>();
        queue.add(u);
        while (!queue.isEmpty()) {
            int a = queue.remove();
            for (int b : adj.get(a)) {
                if (a == u && b == v) {
                    continue;
                }
                if (b == v) {
                    return true;
                }
                if (!seen[b]) {
                    seen[b] = true;
                    queue.add(b);
                }
            }
        }
        return false;
    }

    // adj.get(u) lists the neighbours of vertex u.
    static ArrayList<int[]> criticalLinks(ArrayList<ArrayList<Integer>> adj) {
        ArrayList<int[]> links = new ArrayList<>();
        for (int u = 0; u < adj.size(); u++) {
            for (int v : adj.get(u)) {
                if (u < v && !stillLinked(adj, u, v)) {
                    links.add(new int[] {u, v});
                }
            }
        }
        return links;
    }
}
