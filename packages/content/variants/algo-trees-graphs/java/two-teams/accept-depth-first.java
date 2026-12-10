import java.util.Arrays;

class Solution {
    // adj.get(u) lists the neighbours of vertex u.
    static boolean visit(ArrayList<ArrayList<Integer>> adj, int[] team, int u, int t) {
        team[u] = t;
        for (int v : adj.get(u)) {
            if (team[v] == -1) {
                if (!visit(adj, team, v, 1 - t)) {
                    return false;
                }
            } else if (team[v] == t) {
                return false;
            }
        }
        return true;
    }

    static boolean canSplit(ArrayList<ArrayList<Integer>> adj) {
        int[] team = new int[adj.size()];
        Arrays.fill(team, -1);
        for (int start = 0; start < adj.size(); start++) {
            if (team[start] == -1 && !visit(adj, team, start, 0)) {
                return false;
            }
        }
        return true;
    }
}
