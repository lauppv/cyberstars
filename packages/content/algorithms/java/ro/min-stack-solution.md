```java
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

class StivaMinim {
    private final List<Integer> valori = new ArrayList<>();
    // minime.get(i) este cea mai mica dintre valorile 0..i, deci varful lui minime este mereu raspunsul.
    private final List<Integer> minime = new ArrayList<>();

    void pune(int valoare) {
        valori.add(valoare);
        if (minime.isEmpty()) {
            minime.add(valoare);
        } else {
            minime.add(Math.min(valoare, minime.get(minime.size() - 1)));
        }
    }

    // Integer (nu int) ca sa putem returna null cand stiva este goala.
    Integer scoate() {
        if (valori.isEmpty()) {
            return null;
        }
        minime.remove(minime.size() - 1);
        return valori.remove(valori.size() - 1);
    }

    Integer minim() {
        if (minime.isEmpty()) {
            return null;
        }
        return minime.get(minime.size() - 1);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());

        StivaMinim stiva = new StivaMinim();
        StringBuilder rezultat = new StringBuilder();

        for (int i = 0; i < n; i++) {
            String[] parti = sc.nextLine().trim().split(" ");

            if (parti[0].equals("pune")) {
                stiva.pune(Integer.parseInt(parti[1]));
            } else {
                Integer valoare = parti[0].equals("scoate") ? stiva.scoate() : stiva.minim();
                rezultat.append(valoare == null ? "Goala" : valoare).append('\n');
            }
        }

        System.out.print(rezultat);
    }
}
```
