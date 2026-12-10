```java
import java.util.*; import java.io.*; {{code: umpleLacurile}}

public class Main {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int randuri = scanner.nextInt();
        int coloane = scanner.nextInt();
        char[][] grila = new char[randuri][coloane];
        for (int r = 0; r < randuri; r++) {
            String linie = scanner.next();
            for (int c = 0; c < coloane; c++) {
                grila[r][c] = linie.charAt(c);
            }
        }
        new Solutie().umpleLacurile(grila);
        for (char[] rand : grila) {
            System.out.println(new String(rand));
        }
    }
}
```
