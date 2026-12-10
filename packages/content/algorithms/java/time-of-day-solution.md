```java
import java.util.Scanner;

class Time {
    private int hours;
    private int minutes;

    Time(int hours, int minutes) {
        this.hours = hours;
        this.minutes = minutes;
    }

    void addMinutes(int extra) {
        int total = hours * 60 + minutes + extra;
        // A day has 24 * 60 minutes, so we keep only what is left after the whole days.
        total = total % (24 * 60);
        hours = total / 60;
        minutes = total % 60;
    }

    @Override
    public String toString() {
        return String.format("%02d:%02d", hours, minutes);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String[] start = sc.nextLine().trim().split(" ");
        Time time = new Time(Integer.parseInt(start[0]), Integer.parseInt(start[1]));

        int n = Integer.parseInt(sc.nextLine().trim());

        for (int i = 0; i < n; i++) {
            int extra = Integer.parseInt(sc.nextLine().trim());
            time.addMinutes(extra);
            System.out.println(time);
        }
    }
}
```
