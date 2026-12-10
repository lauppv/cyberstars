import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int total = in.nextInt() * 60 + in.nextInt();
        int n = in.nextInt();
        for (int i = 0; i < n; i++) {
            total = (total + in.nextInt()) % 1440;
            System.out.printf("%02d:%02d%n", total / 60, total % 60);
        }
    }
}
