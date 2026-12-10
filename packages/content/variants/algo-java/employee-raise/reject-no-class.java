import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        String[] names = new String[n];
        int[] salaries = new int[n];
        for (int i = 0; i < n; i++) {
            names[i] = in.next();
            salaries[i] = in.nextInt();
        }
        int p = in.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.println(names[i] + " " + salaries[i] * (100 + p) / 100);
        }
    }
}
