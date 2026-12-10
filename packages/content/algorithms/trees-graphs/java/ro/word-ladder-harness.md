```java
import java.util.*; import java.io.*; {{code: lungimeScara}}

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String inceput = scanner.next();
        String sfarsit = scanner.next();
        int n = scanner.nextInt();
        String[] cuvinte = new String[n];
        for (int i = 0; i < n; i++) {
            cuvinte[i] = scanner.next();
        }
        System.out.println(new Solutie().lungimeScara(inceput, sfarsit, cuvinte));
    }
}
```
