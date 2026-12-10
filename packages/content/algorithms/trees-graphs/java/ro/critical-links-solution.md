```java
class Solutie {
    static int pas;

    // vecini.get(u) are vecinii nodului u.
    static ArrayList<int[]> legaturiCritice(ArrayList<ArrayList<Integer>> vecini) {
        int n = vecini.size();
        // gasit[u] e pasul la care cautarea ajunge prima data in u, -1 pana atunci
        int[] gasit = new int[n];
        // minim[u] e cel mai mic pas la care ajung u si nodurile de sub el printr-o muchie inapoi in sus
        int[] minim = new int[n];
        Arrays.fill(gasit, -1);
        ArrayList<int[]> legaturi = new ArrayList<>();
        pas = 0;
        viziteaza(0, -1, vecini, gasit, minim, legaturi);
        return legaturi;
    }

    static void viziteaza(int u, int parinte, ArrayList<ArrayList<Integer>> vecini,
            int[] gasit, int[] minim, ArrayList<int[]> legaturi) {
        gasit[u] = pas;
        minim[u] = pas;
        pas++;
        for (int v : vecini.get(u)) {
            if (v == parinte) {
                continue;
            }
            if (gasit[v] == -1) {
                viziteaza(v, u, vecini, gasit, minim, legaturi);
                minim[u] = Math.min(minim[u], minim[v]);
                // nimic de sub v nu ajunge deasupra lui, deci u v e singura cale
                if (minim[v] > gasit[u]) {
                    legaturi.add(new int[] {u, v});
                }
            } else {
                minim[u] = Math.min(minim[u], gasit[v]);
            }
        }
    }
}
```
