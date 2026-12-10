```java
import java.util.Scanner;

class Ora {
    private int ore;
    private int minute;

    Ora(int ore, int minute) {
        this.ore = ore;
        this.minute = minute;
    }

    void adaugaMinute(int extra) {
        int total = ore * 60 + minute + extra;
        // O zi are 24 * 60 de minute, asa ca pastram doar ce ramane dupa zilele intregi.
        total = total % (24 * 60);
        ore = total / 60;
        minute = total % 60;
    }

    @Override
    public String toString() {
        return String.format("%02d:%02d", ore, minute);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String[] inceput = sc.nextLine().trim().split(" ");
        Ora ora = new Ora(Integer.parseInt(inceput[0]), Integer.parseInt(inceput[1]));

        int n = Integer.parseInt(sc.nextLine().trim());

        for (int i = 0; i < n; i++) {
            int extra = Integer.parseInt(sc.nextLine().trim());
            ora.adaugaMinute(extra);
            System.out.println(ora);
        }
    }
}
```
