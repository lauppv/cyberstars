```java
import java.util.PriorityQueue;
import java.util.Scanner;

class Sarcina implements Comparable<Sarcina> {
    private final String nume;
    private final int prioritate;
    // Ordinea in care a fost adaugata sarcina, ca sa alegem intre prioritati egale.
    private final int ordine;

    Sarcina(String nume, int prioritate, int ordine) {
        this.nume = nume;
        this.prioritate = prioritate;
        this.ordine = ordine;
    }

    String getNume() {
        return nume;
    }

    @Override
    public int compareTo(Sarcina alta) {
        // Prioritatea mai mare intai; la prioritati egale, cea adaugata prima.
        if (prioritate != alta.prioritate) {
            return Integer.compare(alta.prioritate, prioritate);
        }
        return Integer.compare(ordine, alta.ordine);
    }
}

class CoadaSarcini {
    private final PriorityQueue<Sarcina> sarcini = new PriorityQueue<>();
    private int adaugate = 0;

    void adaugaSarcina(String nume, int prioritate) {
        sarcini.add(new Sarcina(nume, prioritate, adaugate));
        adaugate++;
    }

    // Returneaza null cand nu asteapta nicio sarcina.
    Sarcina urmatoareaSarcina() {
        return sarcini.poll();
    }

    int numar() {
        return sarcini.size();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());

        CoadaSarcini coada = new CoadaSarcini();

        for (int i = 0; i < n; i++) {
            String[] parti = sc.nextLine().trim().split(" ");

            if (parti[0].equals("adauga")) {
                coada.adaugaSarcina(parti[1], Integer.parseInt(parti[2]));
            } else if (parti[0].equals("urmatoarea")) {
                Sarcina sarcina = coada.urmatoareaSarcina();
                System.out.println(sarcina == null ? "Goala" : sarcina.getNume());
            } else {
                System.out.println(coada.numar());
            }
        }
    }
}
```
