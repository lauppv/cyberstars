```java
import java.util.*; import java.io.*; {{code: cheapestFlight}}

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int m = scanner.nextInt();
        ArrayList<ArrayList<int[]>> adj = new ArrayList<>();
        for (int v = 0; v < n; v++) {
            adj.add(new ArrayList<>());
        }
        for (int i = 0; i < m; i++) {
            int u = scanner.nextInt();
            int v = scanner.nextInt();
            int p = scanner.nextInt();
            adj.get(u).add(new int[] {v, p});
        }
        int s = scanner.nextInt();
        int t = scanner.nextInt();
        int k = scanner.nextInt();
        System.out.println(new Solution().cheapestFlight(adj, s, t, k));
    }
}
```
