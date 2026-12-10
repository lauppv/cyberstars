```java
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Scanner;

class Produs {
    final long pret;
    int cantitate;

    Produs(long pret, int cantitate) {
        this.pret = pret;
        this.cantitate = cantitate;
    }
}

class Cos {
    // Un LinkedHashMap pastreaza produsele in ordinea in care au intrat in cos.
    private final Map<String, Produs> produse = new LinkedHashMap<>();

    void adaugaProdus(String nume, int pret, int cantitate) {
        Produs produs = produse.get(nume);
        if (produs == null) {
            produse.put(nume, new Produs(pret, cantitate));
        } else {
            produs.cantitate += cantitate;
        }
    }

    boolean scoateProdus(String nume, int cantitate) {
        Produs produs = produse.get(nume);
        if (produs == null) {
            return false;
        }
        produs.cantitate -= cantitate;
        if (produs.cantitate <= 0) {
            produse.remove(nume);
        }
        return true;
    }

    long getTotal() {
        long total = 0;
        for (Produs produs : produse.values()) {
            total += produs.pret * produs.cantitate;
        }
        return total;
    }

    void afiseazaLista() {
        if (produse.isEmpty()) {
            System.out.println("Cos gol");
            return;
        }
        for (Map.Entry<String, Produs> intrare : produse.entrySet()) {
            Produs produs = intrare.getValue();
            System.out.println(intrare.getKey() + " x " + produs.cantitate + " = " + produs.pret * produs.cantitate);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());
        Cos cos = new Cos();

        for (int i = 0; i < n; i++) {
            String[] parti = sc.nextLine().trim().split(" ");
            if (parti[0].equals("adauga")) {
                cos.adaugaProdus(parti[1], Integer.parseInt(parti[2]), Integer.parseInt(parti[3]));
            } else if (parti[0].equals("scoate")) {
                if (!cos.scoateProdus(parti[1], Integer.parseInt(parti[2]))) {
                    System.out.println("Nu este in cos");
                }
            } else if (parti[0].equals("total")) {
                System.out.println("Total: " + cos.getTotal());
            } else {
                cos.afiseazaLista();
            }
        }
    }
}
```
