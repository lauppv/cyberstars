import java.util.Arrays;

class Solution {
    // adj.get(u) lists the neighbours of vertex u.
    static boolean canSplit(ArrayList<ArrayList<Integer>> adj) {
        int[] team = new int[adj.size()];
        Arrays.fill(team, -1);
        for (int u = 0; u < adj.size(); u++) {
            if (team[u] == -1) {
                team[u] = 0;
            }
            for (int v : adj.get(u)) {
                if (team[v] == -1) {
                    team[v] = 1 - team[u];
                } else if (team[v] == team[u]) {
                    return false;
                }
            }
        }
        return true;
    }
}
