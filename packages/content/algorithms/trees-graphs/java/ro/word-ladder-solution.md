```java
import java.util.ArrayDeque;

class Solutie {
    static boolean diferaOLitera(String a, String b) {
        int diferente = 0;
        for (int i = 0; i < a.length(); i++) {
            if (a.charAt(i) != b.charAt(i)) {
                diferente++;
            }
        }
        return diferente == 1;
    }

    // cuvinte are cuvintele pe care poate ajunge un pas.
    static int lungimeScara(String inceput, String sfarsit, String[] cuvinte) {
        // lungime[i] e numarul de cuvinte din cea mai scurta scara pana la cuvinte[i], 0 daca nu e atins inca
        int[] lungime = new int[cuvinte.length];
        ArrayDeque<Integer> coada = new ArrayDeque<>();
        for (int i = 0; i < cuvinte.length; i++) {
            if (diferaOLitera(inceput, cuvinte[i])) {
                lungime[i] = 2;
                coada.add(i);
            }
        }
        while (!coada.isEmpty()) {
            int u = coada.remove();
            if (cuvinte[u].equals(sfarsit)) {
                return lungime[u];
            }
            for (int i = 0; i < cuvinte.length; i++) {
                if (lungime[i] == 0 && diferaOLitera(cuvinte[u], cuvinte[i])) {
                    lungime[i] = lungime[u] + 1;
                    coada.add(i);
                }
            }
        }
        return -1;
    }
}
```
