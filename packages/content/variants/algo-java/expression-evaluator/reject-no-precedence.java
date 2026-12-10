import java.util.*;

class ExpressionEvaluator {
    private String s;
    private int i;

    long evaluate(String expression) {
        s = expression.replace(" ", "");
        i = 0;
        return sum();
    }

    private long sum() {
        long v = atom();
        while (i < s.length() && s.charAt(i) != ')') {
            char op = s.charAt(i++);
            long r = atom();
            if (op == '+') v += r;
            else if (op == '-') v -= r;
            else if (op == '*') v *= r;
            else v /= r;
        }
        return v;
    }

    private long product() {
        long v = atom();
        while (i < s.length() && (s.charAt(i) == '*' || s.charAt(i) == '/')) {
            char op = s.charAt(i++);
            long r = atom();
            v = op == '*' ? v * r : v / r;
        }
        return v;
    }

    private long atom() {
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
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        ExpressionEvaluator e = new ExpressionEvaluator();
        for (int k = 0; k < n; k++) {
            String line = in.nextLine();
            try {
                System.out.println(e.evaluate(line));
            } catch (ArithmeticException ex) {
                System.out.println("Division by zero");
            }
        }
    }
}
