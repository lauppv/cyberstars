import java.util.*;

public class Main {
    static String s;
    static int i;

    static long evaluate(String expression) {
        s = expression.replace(" ", "");
        i = 0;
        return sum();
    }

    static long sum() {
        long v = product();
        while (i < s.length() && (s.charAt(i) == '+' || s.charAt(i) == '-')) {
            char op = s.charAt(i++);
            long r = product();
            v = op == '+' ? v + r : v - r;
        }
        return v;
    }

    static long product() {
        long v = atom();
        while (i < s.length() && (s.charAt(i) == '*' || s.charAt(i) == '/')) {
            char op = s.charAt(i++);
            long r = atom();
            v = op == '*' ? v * r : v / r;
        }
        return v;
    }

    static long atom() {
        if (s.charAt(i) == '(') {
            i++;
            long v = sum();
            i++;
            return v;
        }
        int start = i;
        while (i < s.length() && Character.isDigit(s.charAt(i))) i++;
        return Long.parseLong(s.substring(start, i));
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        for (int k = 0; k < n; k++) {
            String line = in.nextLine();
            try {
                System.out.println(evaluate(line));
            } catch (ArithmeticException ex) {
                System.out.println("Division by zero");
            }
        }
    }
}
