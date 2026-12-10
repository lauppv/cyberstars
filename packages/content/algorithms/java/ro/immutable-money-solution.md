```java
import java.util.Scanner;

final class Bani {
    private final long centi;
    private final String moneda;

    Bani(long centi, String moneda) {
        this.centi = centi;
        this.moneda = moneda;
    }

    // Citeste o suma ca 12.50 drept 1250 de centi.
    static Bani citeste(String suma, String moneda) {
        String[] parti = suma.split("\\.");
        long centi = Long.parseLong(parti[0]) * 100 + Long.parseLong(parti[1]);
        return new Bani(centi, moneda);
    }

    boolean aceeasiMoneda(Bani altii) {
        return moneda.equals(altii.moneda);
    }

    Bani plus(Bani altii) {
        return new Bani(centi + altii.centi, moneda);
    }

    Bani minus(Bani altii) {
        return new Bani(centi - altii.centi, moneda);
    }

    Bani ori(int k) {
        return new Bani(centi * k, moneda);
    }

    @Override
    public String toString() {
        // Lucram cu valoarea fara semn, apoi punem semnul in fata.
        String semn = centi < 0 ? "-" : "";
        long pozitiv = Math.abs(centi);
        return semn + pozitiv / 100 + "." + String.format("%02d", pozitiv % 100) + " " + moneda;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String[] inceput = sc.nextLine().trim().split(" ");
        Bani bani = Bani.citeste(inceput[0], inceput[1]);

        int n = Integer.parseInt(sc.nextLine().trim());

        for (int i = 0; i < n; i++) {
            String[] parti = sc.nextLine().trim().split(" ");
            String comanda = parti[0];

            if (comanda.equals("arata")) {
                System.out.println(bani);
            } else if (comanda.equals("ori")) {
                bani = bani.ori(Integer.parseInt(parti[1]));
            } else {
                Bani altii = Bani.citeste(parti[1], parti[2]);
                if (!bani.aceeasiMoneda(altii)) {
                    System.out.println("Monede diferite");
                } else if (comanda.equals("plus")) {
                    bani = bani.plus(altii);
                } else {
                    bani = bani.minus(altii);
                }
            }
        }
    }
}
```
