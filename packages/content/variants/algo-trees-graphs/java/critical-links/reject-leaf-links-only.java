class Solution {
    // adj.get(u) lists the neighbours of vertex u.
    static ArrayList<int[]> criticalLinks(ArrayList<ArrayList<Integer>> adj) {
        ArrayList<int[]> links = new ArrayList<>();
        for (int u = 0; u < adj.size(); u++) {
            for (int v : adj.get(u)) {
                // only a vertex with one link looks easy to cut off
                if (u < v && (adj.get(u).size() == 1 || adj.get(v).size() == 1)) {
                    links.add(new int[] {u, v});
                }
            }
        }
        return links;
    }
}
