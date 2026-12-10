```java
class Solutie {
    // vecini.get(u) are oamenii in care are incredere u.
    static int gasesteJudecator(ArrayList<ArrayList<Integer>> vecini) {
        int n = vecini.size();
        int[] increderePrimita = new int[n];
        for (int u = 0; u < n; u++) {
            for (int v : vecini.get(u)) {
                increderePrimita[v]++;
            }
        }
        for (int v = 0; v < n; v++) {
            if (vecini.get(v).isEmpty() && increderePrimita[v] == n - 1) {
                return v;
            }
        }
        return -1;
    }
}
```
