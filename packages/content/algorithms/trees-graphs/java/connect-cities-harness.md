```java
import java.util.*; import java.io.*; {{code: connectCities}}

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
            int c = scanner.nextInt();
            adj.get(u).add(new int[] {v, c});
            adj.get(v).add(new int[] {u, c});
        }
        System.out.println(new Solution().connectCities(adj));
    }
}
```
