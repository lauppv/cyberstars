import java.util.*;

public class Main {
    static long cents(String a) {
        String[] p = a.split("\\.");
        return Long.parseLong(p[0]) * 100 + Long.parseLong(p[1]);
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        final long[] v = {cents(in.next())};
        final String cur = in.next();
        int n = in.nextInt();
        for (int i = 0; i < n; i++) {
            String cmd = in.next();
            if (cmd.equals("show")) {
                long a = Math.abs(v[0]);
                System.out.println((v[0] < 0 ? "-" : "") + a / 100 + "." + String.format("%02d", a % 100) + " " + cur);
            } else if (cmd.equals("times")) {
                v[0] *= in.nextInt();
            } else {
                long d = cents(in.next());
                if (!in.next().equals(cur)) System.out.println("Currency mismatch");
                else v[0] += cmd.equals("plus") ? d : -d;
            }
        }
    }
}
