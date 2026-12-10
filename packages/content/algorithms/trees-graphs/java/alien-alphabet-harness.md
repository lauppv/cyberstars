```java
import java.util.*; import java.io.*; {{code: alienOrder}}

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = scanner.next();
        }
        String order = new Solution().alienOrder(words);
        System.out.println(order.isEmpty() ? "-1" : order);
    }
}
```
