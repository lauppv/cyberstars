import java.util.*;

class ExpressionEvaluator {
    private static int rank(char op) {
        return op == '+' || op == '-' ? 1 : 2;
    }

    private static void apply(Deque<Long> values, Deque<Character> ops) {
        char op = ops.pop();
        long b = values.pop();
        long a = values.pop();
        if (op == '/' && b == 0) throw new IllegalStateException("zero");
        values.push(op == '+' ? a + b : op == '-' ? a - b : op == '*' ? a * b : a / b);
    }

    String evaluate(String expression) {
        Deque<Long> values = new ArrayDeque<>();
        Deque<Character> ops = new ArrayDeque<>();
        try {
            for (int i = 0; i < expression.length(); i++) {
                char c = expression.charAt(i);
                if (c == ' ') continue;
                if (Character.isDigit(c)) {
                    long num = 0;
                    while (i < expression.length() && Character.isDigit(expression.charAt(i))) {
                        num = num * 10 + expression.charAt(i++) - '0';
                    }
                    i--;
                    values.push(num);
                } else if (c == '(') {
                    ops.push(c);
                } else if (c == ')') {
                    while (ops.peek() != '(') apply(values, ops);
                    ops.pop();
                } else {
                    while (!ops.isEmpty() && ops.peek() != '(' && rank(ops.peek()) >= rank(c)) apply(values, ops);
                    ops.push(c);
                }
            }
            while (!ops.isEmpty()) apply(values, ops);
        } catch (IllegalStateException e) {
            return "Division by zero";
        }
        return String.valueOf(values.pop());
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        ExpressionEvaluator e = new ExpressionEvaluator();
        for (int k = 0; k < n; k++) System.out.println(e.evaluate(in.nextLine()));
    }
}
