```java
import java.util.Scanner;

class Fractie {
    private final int numarator;
    private final int numitor;

    Fractie(int numarator, int numitor) {
        // Pastram semnul la numarator, ca numitorul sa fie mereu pozitiv.
        if (numitor < 0) {
            numarator = -numarator;
            numitor = -numitor;
        }
        int d = cmmdc(Math.abs(numarator), numitor);
        this.numarator = numarator / d;
        this.numitor = numitor / d;
    }

    private static int cmmdc(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    boolean esteZero() {
        return numarator == 0;
    }

    Fractie aduna(Fractie alta) {
        return new Fractie(numarator * alta.numitor + alta.numarator * numitor, numitor * alta.numitor);
    }

    Fractie scade(Fractie alta) {
        return new Fractie(numarator * alta.numitor - alta.numarator * numitor, numitor * alta.numitor);
    }

    Fractie inmulteste(Fractie alta) {
        return new Fractie(numarator * alta.numarator, numitor * alta.numitor);
    }

    Fractie imparte(Fractie alta) {
        return new Fractie(numarator * alta.numitor, numitor * alta.numarator);
    }

    @Override
    public String toString() {
        if (numitor == 1) {
            return String.valueOf(numarator);
        }
        return numarator + "/" + numitor;
    }
}

public class Main {
    static Fractie citeste(String linie) {
        String[] parti = linie.trim().split("/");
        return new Fractie(Integer.parseInt(parti[0]), Integer.parseInt(parti[1]));
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Fractie a = citeste(sc.nextLine());
        Fractie b = citeste(sc.nextLine());

        System.out.println(a.aduna(b));
        System.out.println(a.scade(b));
        System.out.println(a.inmulteste(b));
        if (b.esteZero()) {
            System.out.println("Nedefinit");
        } else {
            System.out.println(a.imparte(b));
        }
    }
}
```
