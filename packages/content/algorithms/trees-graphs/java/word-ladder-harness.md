```java
import java.util.*; import java.io.*; {{code: ladderLength}}

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String begin = scanner.next();
        String end = scanner.next();
        int n = scanner.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = scanner.next();
        }
        System.out.println(new Solution().ladderLength(begin, end, words));
    }
}
```
