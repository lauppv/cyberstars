```java
import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

class Automat {
    private final Map<String, Integer> preturi = new HashMap<>();
    private final Map<String, Integer> stoc = new HashMap<>();
    private int credit = 0;

    void adaugaProdus(String cod, int pret, int bucati) {
        preturi.put(cod, pret);
        stoc.put(cod, bucati);
    }

    void introdu(int suma) {
        credit = credit + suma;
    }

    String alege(String cod) {
        // Regulile sunt verificate in ordinea din enunt.
        if (!preturi.containsKey(cod)) {
            return "Produs necunoscut";
        }
        if (stoc.get(cod) == 0) {
            return "Epuizat";
        }
        int pret = preturi.get(cod);
        if (credit < pret) {
            return "Mai introdu " + (pret - credit);
        }
        credit = credit - pret;
        stoc.put(cod, stoc.get(cod) - 1);
        return "Livrat " + cod;
    }

    int restituie() {
        int suma = credit;
        credit = 0;
        return suma;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Automat automat = new Automat();

        int p = Integer.parseInt(sc.nextLine().trim());
        for (int i = 0; i < p; i++) {
            String[] parti = sc.nextLine().trim().split(" ");
            automat.adaugaProdus(parti[0], Integer.parseInt(parti[1]), Integer.parseInt(parti[2]));
        }

        int n = Integer.parseInt(sc.nextLine().trim());
        for (int i = 0; i < n; i++) {
            String[] parti = sc.nextLine().trim().split(" ");

            if (parti[0].equals("introdu")) {
                automat.introdu(Integer.parseInt(parti[1]));
            } else if (parti[0].equals("alege")) {
                System.out.println(automat.alege(parti[1]));
            } else {
                System.out.println("Rest " + automat.restituie());
            }
        }
    }
}
```
