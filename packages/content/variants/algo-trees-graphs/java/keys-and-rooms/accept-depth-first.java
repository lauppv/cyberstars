class Solution {
    // adj.get(u) lists the rooms whose keys are in room u.
    static void visit(ArrayList<ArrayList<Integer>> adj, boolean[] opened, int u) {
        opened[u] = true;
        for (int v : adj.get(u)) {
            if (!opened[v]) {
                visit(adj, opened, v);
            }
        }
    }

    static boolean canOpenAll(ArrayList<ArrayList<Integer>> adj) {
        boolean[] opened = new boolean[adj.size()];
        visit(adj, opened, 0);
        for (boolean room : opened) {
            if (!room) {
                return false;
            }
        }
        return true;
    }
}
