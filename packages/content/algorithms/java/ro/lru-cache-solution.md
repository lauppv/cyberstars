```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.HashMap;
import java.util.Map;

class CacheLRU {
    // O intrare din cache, legata de intrarile folosite chiar inainte si chiar dupa ea.
    private static class Intrare {
        int cheie;
        int valoare;
        Intrare anterior;
        Intrare urmator;

        Intrare(int cheie, int valoare) {
            this.cheie = cheie;
            this.valoare = valoare;
        }
    }

    private final int capacitate;
    private final Map<Integer, Intrare> intrari = new HashMap<>();
    // Doua intrari goale marcheaza capetele: cea mai recent folosita intrare sta dupa inceput,
    // cea folosita cel mai demult sta inainte de sfarsit.
    private final Intrare inceput = new Intrare(0, 0);
    private final Intrare sfarsit = new Intrare(0, 0);

    CacheLRU(int capacitate) {
        this.capacitate = capacitate;
        inceput.urmator = sfarsit;
        sfarsit.anterior = inceput;
    }

    int obtine(int cheie) {
        Intrare intrare = intrari.get(cheie);
        if (intrare == null) {
            return -1;
        }
        mutaInFata(intrare);
        return intrare.valoare;
    }

    void pune(int cheie, int valoare) {
        Intrare intrare = intrari.get(cheie);
        if (intrare != null) {
            intrare.valoare = valoare;
            mutaInFata(intrare);
            return;
        }
        if (intrari.size() == capacitate) {
            Intrare ceaMaiVeche = sfarsit.anterior;
            scoate(ceaMaiVeche);
            intrari.remove(ceaMaiVeche.cheie);
        }
        intrare = new Intrare(cheie, valoare);
        intrari.put(cheie, intrare);
        adaugaDupaInceput(intrare);
    }

    private void mutaInFata(Intrare intrare) {
        scoate(intrare);
        adaugaDupaInceput(intrare);
    }

    private void scoate(Intrare intrare) {
        intrare.anterior.urmator = intrare.urmator;
        intrare.urmator.anterior = intrare.anterior;
    }

    private void adaugaDupaInceput(Intrare intrare) {
        intrare.anterior = inceput;
        intrare.urmator = inceput.urmator;
        inceput.urmator.anterior = intrare;
        inceput.urmator = intrare;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        String[] prima = in.readLine().trim().split(" ");
        int capacitate = Integer.parseInt(prima[0]);
        int n = Integer.parseInt(prima[1]);

        CacheLRU cache = new CacheLRU(capacitate);
        StringBuilder rezultat = new StringBuilder();

        for (int i = 0; i < n; i++) {
            String[] parti = in.readLine().trim().split(" ");
            int cheie = Integer.parseInt(parti[1]);
            if (parti[0].equals("pune")) {
                cache.pune(cheie, Integer.parseInt(parti[2]));
            } else {
                rezultat.append(cache.obtine(cheie)).append('\n');
            }
        }

        System.out.print(rezultat);
    }
}
```
