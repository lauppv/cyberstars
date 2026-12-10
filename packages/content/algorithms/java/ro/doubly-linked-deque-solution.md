```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

class Nod {
    int valoare;
    Nod anterior;
    Nod urmator;

    Nod(int valoare) {
        this.valoare = valoare;
    }
}

class CoadaDubla {
    private Nod cap;
    private Nod coada;

    void adaugaInceput(int valoare) {
        Nod nod = new Nod(valoare);
        if (cap == null) {
            cap = nod;
            coada = nod;
        } else {
            nod.urmator = cap;
            cap.anterior = nod;
            cap = nod;
        }
    }

    void adaugaSfarsit(int valoare) {
        Nod nod = new Nod(valoare);
        if (coada == null) {
            cap = nod;
            coada = nod;
        } else {
            nod.anterior = coada;
            coada.urmator = nod;
            coada = nod;
        }
    }

    // Integer (nu int), ca o coada dubla goala sa poata returna null.
    Integer scoateInceput() {
        if (cap == null) {
            return null;
        }
        int valoare = cap.valoare;
        cap = cap.urmator;
        if (cap == null) {
            // Coada dubla este goala acum, deci coada nu trebuie sa pastreze nodul vechi.
            coada = null;
        } else {
            cap.anterior = null;
        }
        return valoare;
    }

    Integer scoateSfarsit() {
        if (coada == null) {
            return null;
        }
        int valoare = coada.valoare;
        // anterior ne lasa sa facem un pas inapoi de la ultimul nod dintr-o miscare.
        coada = coada.anterior;
        if (coada == null) {
            cap = null;
        } else {
            coada.urmator = null;
        }
        return valoare;
    }

    String text() {
        if (cap == null) {
            return "Goala";
        }
        StringBuilder text = new StringBuilder();
        for (Nod nod = cap; nod != null; nod = nod.urmator) {
            if (nod != cap) {
                text.append(' ');
            }
            text.append(nod.valoare);
        }
        return text.toString();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        int n = Integer.parseInt(in.readLine().trim());
        CoadaDubla coadaDubla = new CoadaDubla();
        StringBuilder rezultat = new StringBuilder();

        for (int i = 0; i < n; i++) {
            String[] parti = in.readLine().trim().split(" ");
            String comanda = parti[0];

            if (comanda.equals("adaugaInceput")) {
                coadaDubla.adaugaInceput(Integer.parseInt(parti[1]));
            } else if (comanda.equals("adaugaSfarsit")) {
                coadaDubla.adaugaSfarsit(Integer.parseInt(parti[1]));
            } else if (comanda.equals("afiseaza")) {
                rezultat.append(coadaDubla.text()).append('\n');
            } else {
                Integer valoare = comanda.equals("scoateInceput") ? coadaDubla.scoateInceput() : coadaDubla.scoateSfarsit();
                rezultat.append(valoare == null ? "Goala" : valoare).append('\n');
            }
        }

        System.out.print(rezultat);
    }
}
```
