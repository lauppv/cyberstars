```java
import java.util.Scanner;

class EvaluatorExpresii {
    private String text;
    private int pozitie;

    long evalueaza(String expresie) {
        // Fara spatii, fiecare caracter este o cifra, un operator sau o paranteza.
        text = expresie.replace(" ", "");
        pozitie = 0;
        return suma();
    }

    // O suma: produse legate prin + si -, calculate de la stanga la dreapta.
    private long suma() {
        long valoare = produs();
        while (pozitie < text.length() && (text.charAt(pozitie) == '+' || text.charAt(pozitie) == '-')) {
            char operator = text.charAt(pozitie);
            pozitie++;
            long dreapta = produs();
            valoare = operator == '+' ? valoare + dreapta : valoare - dreapta;
        }
        return valoare;
    }

    // Un produs: valori simple legate prin * si /, care se leaga mai strans decat + si -.
    private long produs() {
        long valoare = simplu();
        while (pozitie < text.length() && (text.charAt(pozitie) == '*' || text.charAt(pozitie) == '/')) {
            char operator = text.charAt(pozitie);
            pozitie++;
            long dreapta = simplu();
            if (operator == '*') {
                valoare = valoare * dreapta;
            } else {
                if (dreapta == 0) {
                    throw new ArithmeticException("Impartire la zero");
                }
                // Operatorul / din Java elimina partea de dupa virgula, cum cere enuntul.
                valoare = valoare / dreapta;
            }
        }
        return valoare;
    }

    // O valoare simpla: un numar, sau o expresie intreaga intre paranteze.
    private long simplu() {
        if (text.charAt(pozitie) == '(') {
            pozitie++;
            long valoare = suma();
            pozitie++;
            return valoare;
        }
        long numar = 0;
        while (pozitie < text.length() && Character.isDigit(text.charAt(pozitie))) {
            numar = numar * 10 + (text.charAt(pozitie) - '0');
            pozitie++;
        }
        return numar;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());
        EvaluatorExpresii evaluator = new EvaluatorExpresii();

        for (int i = 0; i < n; i++) {
            String expresie = sc.nextLine();
            try {
                System.out.println(evaluator.evalueaza(expresie));
            } catch (ArithmeticException e) {
                System.out.println("Impartire la zero");
            }
        }
    }
}
```
