```java
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

interface Platibil {
    long getPlata();
}

class AngajatSalariat implements Platibil {
    private final long salariu;

    AngajatSalariat(long salariu) {
        this.salariu = salariu;
    }

    @Override
    public long getPlata() {
        return salariu;
    }
}

class AngajatPeOra implements Platibil {
    private final long ore;
    private final long tarif;

    AngajatPeOra(long ore, long tarif) {
        this.ore = ore;
        this.tarif = tarif;
    }

    @Override
    public long getPlata() {
        if (ore <= 40) {
            return ore * tarif;
        }
        // Fiecare ora peste 40 este platita dublu.
        return 40 * tarif + (ore - 40) * tarif * 2;
    }
}

class Factura implements Platibil {
    private final long cantitate;
    private final long pret;

    Factura(long cantitate, long pret) {
        this.cantitate = cantitate;
        this.pret = pret;
    }

    @Override
    public long getPlata() {
        return cantitate * pret;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());

        List<String> nume = new ArrayList<>();
        List<Platibil> plati = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            String[] parti = sc.nextLine().trim().split(" ");
            nume.add(parti[1]);
            if (parti[0].equals("salariat")) {
                plati.add(new AngajatSalariat(Long.parseLong(parti[2])));
            } else if (parti[0].equals("peora")) {
                plati.add(new AngajatPeOra(Long.parseLong(parti[2]), Long.parseLong(parti[3])));
            } else {
                plati.add(new Factura(Long.parseLong(parti[2]), Long.parseLong(parti[3])));
            }
        }

        long total = 0;
        for (int i = 0; i < n; i++) {
            // Bucla nu tine cont de clasa: orice Platibil are getPlata().
            long suma = plati.get(i).getPlata();
            System.out.println(nume.get(i) + ": " + suma);
            total += suma;
        }
        System.out.println("Total: " + total);
    }
}
```
