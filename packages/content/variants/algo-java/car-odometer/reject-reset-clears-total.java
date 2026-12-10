import java.util.*;

class Car {
    int total, trip;

    void drive(int km) {
        total = (total + km) % 1000000;
        trip += km;
    }

    void resetTrip() {
        total = 0;
        trip = 0;
    }

    String show() {
        return String.format("%06d %d", total, trip);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        Car car = new Car();
        for (int i = 0; i < n; i++) {
            String[] p = in.nextLine().trim().split(" ");
            if (p[0].equals("drive")) car.drive(Integer.parseInt(p[1]));
            else if (p[0].equals("reset")) car.resetTrip();
            else System.out.println(car.show());
        }
    }
}
