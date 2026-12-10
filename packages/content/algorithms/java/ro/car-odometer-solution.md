```java
import java.util.Scanner;

class Masina {
    // Contorul total are 6 cifre, asa ca incepe din nou dupa 999999.
    private static final int LIMITA = 1000000;

    private int total = 0;
    private int parcurs = 0;

    void conduce(int km) {
        total = (total + km) % LIMITA;
        parcurs = parcurs + km;
    }

    void reseteazaParcurs() {
        parcurs = 0;
    }

    String arata() {
        return String.format("%06d %d", total, parcurs);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());
        Masina masina = new Masina();

        for (int i = 0; i < n; i++) {
            String[] parti = sc.nextLine().trim().split(" ");

            if (parti[0].equals("conduce")) {
                masina.conduce(Integer.parseInt(parti[1]));
            } else if (parti[0].equals("reseteaza")) {
                masina.reseteazaParcurs();
            } else {
                System.out.println(masina.arata());
            }
        }
    }
}
```
