```java
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

class Angajat {
    private final String nume;
    private int salariu;

    Angajat(String nume, int salariu) {
        this.nume = nume;
        this.salariu = salariu;
    }

    void mareste(int procent) {
        // Impartirea intre numere intregi rotunjeste in jos, exact ce ne trebuie.
        salariu = salariu * (100 + procent) / 100;
    }

    @Override
    public String toString() {
        return nume + " " + salariu;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());
        List<Angajat> angajati = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            String[] parti = sc.nextLine().trim().split(" ");
            angajati.add(new Angajat(parti[0], Integer.parseInt(parti[1])));
        }

        int procent = Integer.parseInt(sc.nextLine().trim());

        for (Angajat angajat : angajati) {
            angajat.mareste(procent);
            System.out.println(angajat);
        }
    }
}
```
