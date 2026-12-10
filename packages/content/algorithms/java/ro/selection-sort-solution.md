```java
import java.util.Scanner;

public class Main {
    static void afiseazaTablou(int[] valori) {
        StringBuilder linie = new StringBuilder();
        for (int i = 0; i < valori.length; i++) {
            if (i > 0) {
                linie.append(' ');
            }
            linie.append(valori[i]);
        }
        System.out.println(linie);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());
        String[] parti = sc.nextLine().trim().split(" ");
        int[] valori = new int[n];
        for (int i = 0; i < n; i++) {
            valori[i] = Integer.parseInt(parti[i]);
        }

        for (int i = 0; i < n - 1; i++) {
            int minim = i;
            for (int j = i + 1; j < n; j++) {
                // Strict mai mic, ca primul dintre valorile egale sa ramana minimul.
                if (valori[j] < valori[minim]) {
                    minim = j;
                }
            }
            int temp = valori[i];
            valori[i] = valori[minim];
            valori[minim] = temp;
            afiseazaTablou(valori);
        }
    }
}
```
