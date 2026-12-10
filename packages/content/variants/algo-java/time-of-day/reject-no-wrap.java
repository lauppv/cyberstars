import java.util.*;

class Time {
    private int hours;
    private int minutes;

    Time(int hours, int minutes) {
        this.hours = hours;
        this.minutes = minutes;
    }

    void addMinutes(int extra) {
        int total = hours * 60 + minutes + extra;
        hours = total / 60;
        minutes = total % 60;
    }

    public String toString() {
        return String.format("%02d:%02d", hours, minutes);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Time t = new Time(in.nextInt(), in.nextInt());
        int n = in.nextInt();
        for (int i = 0; i < n; i++) {
            t.addMinutes(in.nextInt());
            System.out.println(t);
        }
    }
}
