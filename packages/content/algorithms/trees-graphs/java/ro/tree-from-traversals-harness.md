```java
import java.util.*; import java.io.*; {{code: dinParcurgeri}}

class Nod {
    int valoare;
    Nod stanga;
    Nod dreapta;

    Nod(int valoare) {
        this.valoare = valoare;
    }
}

public class Main {
    // Scrie un arbore inapoi pe o linie, nivel cu nivel, ca la intrare.
    static String arboreInLinie(Nod radacina) {
        if (radacina == null) {
            return "null";
        }
        StringBuilder linie = new StringBuilder(String.valueOf(radacina.valoare));
        // Unde se termina ultima valoare: null-urile de dupa ea se lasa deoparte.
        int pastrat = linie.length();
        Queue<Nod> coada = new ArrayDeque<>();
        coada.add(radacina);
        while (!coada.isEmpty()) {
            Nod nod = coada.remove();
            for (Nod copil : new Nod[] {nod.stanga, nod.dreapta}) {
                if (copil == null) {
                    linie.append(" null");
                } else {
                    linie.append(" ").append(copil.valoare);
                    pastrat = linie.length();
                    coada.add(copil);
                }
            }
        }
        return linie.substring(0, pastrat);
    }

    // Citeste n numere de pe o linie
    static int[] citesteValori(BufferedReader cititor, int n) throws IOException {
        String[] bucati = cititor.readLine().trim().split("\\s+");
        int[] valori = new int[n];
        for (int i = 0; i < n; i++) {
            valori[i] = Integer.parseInt(bucati[i]);
        }
        return valori;
    }

    public static void main(String[] args) throws Exception {
        BufferedReader cititor = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(cititor.readLine().trim());
        int[] preordine = citesteValori(cititor, n);
        int[] inordine = citesteValori(cititor, n);
        System.out.println(arboreInLinie(new Solutie().dinParcurgeri(preordine, inordine)));
    }
}
```
