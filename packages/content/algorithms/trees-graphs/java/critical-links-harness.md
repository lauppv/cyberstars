```java
import java.util.*; import java.io.*; {{code: criticalLinks}}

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
            adj.get(v).add(u);
        }
        ArrayList<int[]> links = new ArrayList<>();
        for (int[] link : new Solution().criticalLinks(adj)) {
            links.add(new int[] {Math.min(link[0], link[1]), Math.max(link[0], link[1])});
        }
        if (links.isEmpty()) {
            System.out.println(-1);
            return;
        }
        links.sort((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);
        StringBuilder out = new StringBuilder();
        for (int[] link : links) {
            out.append(link[0]).append(' ').append(link[1]).append('\n');
        }
        System.out.print(out);
    }
}
```
