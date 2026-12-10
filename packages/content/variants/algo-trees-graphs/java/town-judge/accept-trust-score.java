class Solution {
    // adj.get(u) lists the people u trusts.
    static int findJudge(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        int[] score = new int[n];
        for (int u = 0; u < n; u++) {
            for (int v : adj.get(u)) {
                score[u]--;
                score[v]++;
            }
        }
        for (int v = 0; v < n; v++) {
            if (score[v] == n - 1) {
                return v;
            }
        }
        return -1;
    }
}
