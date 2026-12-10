```java
import java.util.*; import java.io.*; {{code: extraCable}}

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int m = scanner.nextInt();
        int[][] cables = new int[m][2];
        for (int i = 0; i < m; i++) {
            cables[i][0] = scanner.nextInt();
            cables[i][1] = scanner.nextInt();
        }
        int i = new Solution().extraCable(cables);
        System.out.println(cables[i][0] + " " + cables[i][1]);
    }
}
```
