```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.Arrays;
import java.util.PriorityQueue;

class Sedinta implements Comparable<Sedinta> {
    final int inceput;
    final int sfarsit;

    Sedinta(int inceput, int sfarsit) {
        this.inceput = inceput;
        this.sfarsit = sfarsit;
    }

    @Override
    public int compareTo(Sedinta alta) {
        return Integer.compare(inceput, alta.inceput);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        int n = Integer.parseInt(in.readLine().trim());
        Sedinta[] sedinte = new Sedinta[n];
        for (int i = 0; i < n; i++) {
            String[] parti = in.readLine().trim().split(" ");
            sedinte[i] = new Sedinta(Integer.parseInt(parti[0]), Integer.parseInt(parti[1]));
        }

        // Luam sedintele in ordinea in care incep.
        Arrays.sort(sedinte);

        // Orele de sfarsit ale salilor folosite, cea mai devreme prima.
        PriorityQueue<Integer> sfarsitSali = new PriorityQueue<>();
        int sali = 0;
        for (Sedinta sedinta : sedinte) {
            // O sala a carei sedinta s-a terminat pana acum este din nou libera.
            if (!sfarsitSali.isEmpty() && sfarsitSali.peek() <= sedinta.inceput) {
                sfarsitSali.poll();
            }
            sfarsitSali.add(sedinta.sfarsit);
            sali = Math.max(sali, sfarsitSali.size());
        }

        System.out.println(sali);
    }
}
```
