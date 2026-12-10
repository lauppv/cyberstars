```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Scanner;

class NumaratorCuvinte {
    private final Map<String, Integer> aparitii = new HashMap<>();

    void adaugaLinie(String linie) {
        // trim() scoate spatiile de la capete, iar " +" imparte dupa unul sau mai multe spatii.
        String text = linie.trim();
        if (text.isEmpty()) {
            return;
        }
        for (String cuvant : text.split(" +")) {
            String mic = cuvant.toLowerCase();
            aparitii.put(mic, aparitii.getOrDefault(mic, 0) + 1);
        }
    }

    List<String> primele(int k) {
        List<String> cuvinte = new ArrayList<>(aparitii.keySet());
        // Cele mai frecvente primele; la egalitate, in ordine alfabetica.
        cuvinte.sort((a, b) -> {
            int dupaNumar = Integer.compare(aparitii.get(b), aparitii.get(a));
            if (dupaNumar != 0) {
                return dupaNumar;
            }
            return a.compareTo(b);
        });
        List<String> rezultat = new ArrayList<>();
        for (int i = 0; i < k && i < cuvinte.size(); i++) {
            String cuvant = cuvinte.get(i);
            rezultat.add(cuvant + " " + aparitii.get(cuvant));
        }
        return rezultat;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String[] prima = sc.nextLine().trim().split(" ");
        int n = Integer.parseInt(prima[0]);
        int k = Integer.parseInt(prima[1]);

        NumaratorCuvinte numarator = new NumaratorCuvinte();
        for (int i = 0; i < n; i++) {
            numarator.adaugaLinie(sc.nextLine());
        }

        for (String linie : numarator.primele(k)) {
            System.out.println(linie);
        }
    }
}
```
