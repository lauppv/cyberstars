```java
import java.util.Scanner;

class BufferCircular {
    private final int[] valori;
    private int inceput = 0;
    private int numar = 0;

    BufferCircular(int capacitate) {
        valori = new int[capacitate];
    }

    void scrie(int valoare) {
        if (numar == valori.length) {
            // Plin: eliminam cea mai veche valoare ca sa facem loc.
            inceput = (inceput + 1) % valori.length;
            numar--;
        }
        // Cea mai noua valoare merge imediat dupa ultima, ocolind array-ul.
        valori[(inceput + numar) % valori.length] = valoare;
        numar++;
    }

    // Integer (nu int) ca sa putem returna null cand bufferul este gol.
    Integer citeste() {
        if (numar == 0) {
            return null;
        }
        int valoare = valori[inceput];
        inceput = (inceput + 1) % valori.length;
        numar--;
        return valoare;
    }

    String afiseaza() {
        if (numar == 0) {
            return "Gol";
        }
        StringBuilder linie = new StringBuilder();
        for (int i = 0; i < numar; i++) {
            if (i > 0) {
                linie.append(' ');
            }
            linie.append(valori[(inceput + i) % valori.length]);
        }
        return linie.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int k = Integer.parseInt(sc.nextLine().trim());
        int n = Integer.parseInt(sc.nextLine().trim());

        BufferCircular buffer = new BufferCircular(k);

        for (int i = 0; i < n; i++) {
            String[] parti = sc.nextLine().trim().split(" ");

            if (parti[0].equals("scrie")) {
                buffer.scrie(Integer.parseInt(parti[1]));
            } else if (parti[0].equals("citeste")) {
                Integer valoare = buffer.citeste();
                System.out.println(valoare == null ? "Gol" : valoare.toString());
            } else {
                System.out.println(buffer.afiseaza());
            }
        }
    }
}
```
