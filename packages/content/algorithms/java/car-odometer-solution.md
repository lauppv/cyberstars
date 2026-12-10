```java
import java.util.Scanner;

class Car {
    // The total counter has 6 digits, so it starts again after 999999.
    private static final int LIMIT = 1000000;

    private int total = 0;
    private int trip = 0;

    void drive(int km) {
        total = (total + km) % LIMIT;
        trip = trip + km;
    }

    void resetTrip() {
        trip = 0;
    }

    String show() {
        return String.format("%06d %d", total, trip);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());
        Car car = new Car();

        for (int i = 0; i < n; i++) {
            String[] parts = sc.nextLine().trim().split(" ");

            if (parts[0].equals("drive")) {
                car.drive(Integer.parseInt(parts[1]));
            } else if (parts[0].equals("reset")) {
                car.resetTrip();
            } else {
                System.out.println(car.show());
            }
        }
    }
}
```
