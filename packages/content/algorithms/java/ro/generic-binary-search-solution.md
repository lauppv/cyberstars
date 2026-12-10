```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    // O singura metoda pentru orice tip T ale carui valori pot fi comparate intre ele.
    static <T extends Comparable<T>> int cautareBinara(T[] elemente, T tinta) {
        int stanga = 0;
        int dreapta = elemente.length - 1;
        while (stanga <= dreapta) {
            int mijloc = stanga + (dreapta - stanga) / 2;
            int ordine = elemente[mijloc].compareTo(tinta);
            if (ordine == 0) {
                return mijloc;
            } else if (ordine < 0) {
                // Valoarea din mijloc este mai mica, deci tinta poate fi doar in dreapta.
                stanga = mijloc + 1;
            } else {
                dreapta = mijloc - 1;
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        String tip = in.readLine().trim();
        int n = Integer.parseInt(in.readLine().trim());
        String[] valori = in.readLine().trim().split(" ");
        int q = Integer.parseInt(in.readLine().trim());
        String[] cautari = in.readLine().trim().split(" ");

        StringBuilder rezultat = new StringBuilder();

        if (tip.equals("int")) {
            Integer[] elemente = new Integer[n];
            for (int i = 0; i < n; i++) {
                elemente[i] = Integer.parseInt(valori[i]);
            }
            for (int i = 0; i < q; i++) {
                rezultat.append(cautareBinara(elemente, Integer.parseInt(cautari[i]))).append('\n');
            }
        } else {
            for (int i = 0; i < q; i++) {
                rezultat.append(cautareBinara(valori, cautari[i])).append('\n');
            }
        }

        System.out.print(rezultat);
    }
}
```
