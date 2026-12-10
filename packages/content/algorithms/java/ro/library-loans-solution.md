```java
import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

class Biblioteca {
    // Pentru fiecare ID de carte: cate exemplare sunt si cate sunt libere.
    private final Map<String, Integer> total = new HashMap<>();
    private final Map<String, Integer> libere = new HashMap<>();

    void adaugaCarte(String id) {
        total.put(id, total.getOrDefault(id, 0) + 1);
        libere.put(id, libere.getOrDefault(id, 0) + 1);
    }

    String imprumuta(String id) {
        if (!total.containsKey(id)) {
            return "Carte inexistenta";
        }
        if (libere.get(id) == 0) {
            return "Indisponibil";
        }
        libere.put(id, libere.get(id) - 1);
        return "Imprumutat " + id;
    }

    String returneazaCarte(String id) {
        // Un exemplar poate reveni doar daca sunt mai putine exemplare libere decat in total.
        if (!total.containsKey(id) || libere.get(id).equals(total.get(id))) {
            return "Neimprumutat";
        }
        libere.put(id, libere.get(id) + 1);
        return "Returnat " + id;
    }

    String stare(String id) {
        if (!total.containsKey(id)) {
            return "Carte inexistenta";
        }
        return id + ": " + libere.get(id) + " din " + total.get(id) + " disponibile";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());

        Biblioteca biblioteca = new Biblioteca();

        for (int i = 0; i < n; i++) {
            String[] parti = sc.nextLine().trim().split(" ");
            String comanda = parti[0];
            String id = parti[1];

            if (comanda.equals("adauga")) {
                biblioteca.adaugaCarte(id);
            } else if (comanda.equals("imprumuta")) {
                System.out.println(biblioteca.imprumuta(id));
            } else if (comanda.equals("returneaza")) {
                System.out.println(biblioteca.returneazaCarte(id));
            } else {
                System.out.println(biblioteca.stare(id));
            }
        }
    }
}
```
