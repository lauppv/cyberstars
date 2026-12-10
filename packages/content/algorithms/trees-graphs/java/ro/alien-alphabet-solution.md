```java
class Solutie {
    // cuvinte e lista, sortata dupa regula extraterestra.
    static String ordineaLiterelor(String[] cuvinte) {
        boolean[] apare = new boolean[26];
        int litere = 0;
        for (String cuvant : cuvinte) {
            for (char litera : cuvant.toCharArray()) {
                if (!apare[litera - 'a']) {
                    apare[litera - 'a'] = true;
                    litere++;
                }
            }
        }
        // inainte[x][y] e true cand litera x vine inaintea literei y
        boolean[][] inainte = new boolean[26][26];
        // asteapta[y] numara literele care mai trebuie sa vina inaintea lui y
        int[] asteapta = new int[26];
        for (int i = 0; i < cuvinte.length - 1; i++) {
            String sus = cuvinte[i];
            String jos = cuvinte[i + 1];
            int k = 0;
            while (k < sus.length() && k < jos.length() && sus.charAt(k) == jos.charAt(k)) {
                k++;
            }
            if (k == sus.length() || k == jos.length()) {
                // un cuvant e inceputul celuilalt, deci cel mai scurt trebuie sa fie sus
                if (sus.length() > jos.length()) {
                    return "";
                }
                continue;
            }
            int x = sus.charAt(k) - 'a';
            int y = jos.charAt(k) - 'a';
            if (!inainte[x][y]) {
                inainte[x][y] = true;
                asteapta[y]++;
            }
        }
        StringBuilder ordine = new StringBuilder();
        boolean[] gata = new boolean[26];
        while (true) {
            // prima litera libera in ordinea din engleza
            int aleasa = -1;
            for (int x = 0; x < 26; x++) {
                if (apare[x] && !gata[x] && asteapta[x] == 0) {
                    aleasa = x;
                    break;
                }
            }
            if (aleasa == -1) {
                break;
            }
            gata[aleasa] = true;
            ordine.append((char) ('a' + aleasa));
            for (int y = 0; y < 26; y++) {
                if (inainte[aleasa][y]) {
                    asteapta[y]--;
                }
            }
        }
        if (ordine.length() < litere) {
            return "";
        }
        return ordine.toString();
    }
}
```
