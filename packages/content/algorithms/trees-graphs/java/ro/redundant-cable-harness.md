```java
import java.util.*; import java.io.*; {{code: cablulInPlus}}

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int m = scanner.nextInt();
        int[][] cabluri = new int[m][2];
        for (int i = 0; i < m; i++) {
            cabluri[i][0] = scanner.nextInt();
            cabluri[i][1] = scanner.nextInt();
        }
        int i = new Solutie().cablulInPlus(cabluri);
        System.out.println(cabluri[i][0] + " " + cabluri[i][1]);
    }
}
```
