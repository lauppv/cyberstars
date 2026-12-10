```java
import java.util.*; import java.io.*; {{code: legaturiCritice}}

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int m = scanner.nextInt();
        ArrayList<ArrayList<Integer>> vecini = new ArrayList<>();
        for (int v = 0; v < n; v++) {
            vecini.add(new ArrayList<>());
        }
        for (int i = 0; i < m; i++) {
            int u = scanner.nextInt();
            int v = scanner.nextInt();
            vecini.get(u).add(v);
            vecini.get(v).add(u);
        }
        ArrayList<int[]> legaturi = new ArrayList<>();
        for (int[] legatura : new Solutie().legaturiCritice(vecini)) {
            legaturi.add(new int[] {Math.min(legatura[0], legatura[1]), Math.max(legatura[0], legatura[1])});
        }
        if (legaturi.isEmpty()) {
            System.out.println(-1);
            return;
        }
        legaturi.sort((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);
        StringBuilder iesire = new StringBuilder();
        for (int[] legatura : legaturi) {
            iesire.append(legatura[0]).append(' ').append(legatura[1]).append('\n');
        }
        System.out.print(iesire);
    }
}
```
