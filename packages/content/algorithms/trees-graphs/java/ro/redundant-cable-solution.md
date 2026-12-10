```java
class Solutie {
    // cabluri[i] e cablul de pe linia i, un vector {u, v}.
    static int cablulInPlus(int[][] cabluri) {
        // grup[v] duce spre turnul care tine locul grupului lui v
        int[] grup = new int[cabluri.length];
        for (int v = 0; v < cabluri.length; v++) {
            grup[v] = v;
        }
        for (int i = 0; i < cabluri.length; i++) {
            int a = gaseste(grup, cabluri[i][0]);
            int b = gaseste(grup, cabluri[i][1]);
            // capetele sunt deja legate, deci cablul acesta inchide cercul
            if (a == b) {
                return i;
            }
            grup[a] = b;
        }
        return -1;
    }

    static int gaseste(int[] grup, int v) {
        while (grup[v] != v) {
            v = grup[v];
        }
        return v;
    }
}
```
