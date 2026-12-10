```java
import java.util.*; import java.io.*; {{code: fewestFlights}}

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int m = scanner.nextInt();
        ArrayList<ArrayList<Integer>> adj = new ArrayList<>();
        for (int v = 0; v < n; v++) {
            adj.add(new ArrayList<>());
        }
        for (int i = 0; i < m; i++) {
            int u = scanner.nextInt();
            int v = scanner.nextInt();
            adj.get(u).add(v);
        }
        int s = scanner.nextInt();
        int t = scanner.nextInt();
        System.out.println(new Solution().fewestFlights(adj, s, t));
    }
}
```
