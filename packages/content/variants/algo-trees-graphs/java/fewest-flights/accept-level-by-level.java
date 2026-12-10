class Solution {
    // adj.get(u) lists the cities you can fly to from u.
    static int fewestFlights(ArrayList<ArrayList<Integer>> adj, int s, int t) {
        boolean[] seen = new boolean[adj.size()];
        seen[s] = true;
        ArrayList<Integer> level = new ArrayList<>();
        level.add(s);
        int flights = 0;
        while (!level.isEmpty()) {
            if (level.contains(t)) {
                return flights;
            }
            ArrayList<Integer> nextLevel = new ArrayList<>();
            for (int u : level) {
                for (int v : adj.get(u)) {
                    if (!seen[v]) {
                        seen[v] = true;
                        nextLevel.add(v);
                    }
                }
            }
            level = nextLevel;
            flights++;
        }
        return -1;
    }
}
