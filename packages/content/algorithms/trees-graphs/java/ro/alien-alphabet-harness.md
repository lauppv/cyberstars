```java
import java.util.*; import java.io.*; {{code: ordineaLiterelor}}

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        String[] cuvinte = new String[n];
        for (int i = 0; i < n; i++) {
            cuvinte[i] = scanner.next();
        }
        String ordine = new Solutie().ordineaLiterelor(cuvinte);
        System.out.println(ordine.isEmpty() ? "-1" : ordine);
    }
}
```
