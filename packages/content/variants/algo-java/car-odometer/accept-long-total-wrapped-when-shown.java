import java.util.*;

class Car {
    private long odometer;
    private long sinceReset;

    void drive(int km) {
        odometer += km;
        sinceReset += km;
    }

    void resetTrip() {
        sinceReset = 0;
    }

    String show() {
        String digits = String.valueOf(odometer % 1000000);
        while (digits.length() < 6) {
            digits = "0" + digits;
        }
        return digits + " " + sinceReset;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        Car car = new Car();
        for (int i = 0; i < n; i++) {
            String cmd = in.next();
            switch (cmd) {
                case "drive" -> car.drive(in.nextInt());
                case "reset" -> car.resetTrip();
                default -> System.out.println(car.show());
            }
        }
    }
}
