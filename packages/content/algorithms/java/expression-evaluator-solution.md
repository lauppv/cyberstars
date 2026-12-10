```java
import java.util.Scanner;

class ExpressionEvaluator {
    private String text;
    private int pos;

    long evaluate(String expression) {
        // Without the spaces, every character is a digit, an operator or a parenthesis.
        text = expression.replace(" ", "");
        pos = 0;
        return sum();
    }

    // A sum: products joined by + and -, worked out from left to right.
    private long sum() {
        long value = product();
        while (pos < text.length() && (text.charAt(pos) == '+' || text.charAt(pos) == '-')) {
            char op = text.charAt(pos);
            pos++;
            long right = product();
            value = op == '+' ? value + right : value - right;
        }
        return value;
    }

    // A product: single values joined by * and /, so they bind tighter than + and -.
    private long product() {
        long value = single();
        while (pos < text.length() && (text.charAt(pos) == '*' || text.charAt(pos) == '/')) {
            char op = text.charAt(pos);
            pos++;
            long right = single();
            if (op == '*') {
                value = value * right;
            } else {
                if (right == 0) {
                    throw new ArithmeticException("Division by zero");
                }
                // Java's / drops the part after the point, as the statement asks.
                value = value / right;
            }
        }
        return value;
    }

    // A single value: a number, or a whole expression in parentheses.
    private long single() {
        if (text.charAt(pos) == '(') {
            pos++;
            long value = sum();
            pos++;
            return value;
        }
        long number = 0;
        while (pos < text.length() && Character.isDigit(text.charAt(pos))) {
            number = number * 10 + (text.charAt(pos) - '0');
            pos++;
        }
        return number;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());
        ExpressionEvaluator evaluator = new ExpressionEvaluator();

        for (int i = 0; i < n; i++) {
            String expression = sc.nextLine();
            try {
                System.out.println(evaluator.evaluate(expression));
            } catch (ArithmeticException e) {
                System.out.println("Division by zero");
            }
        }
    }
}
```
