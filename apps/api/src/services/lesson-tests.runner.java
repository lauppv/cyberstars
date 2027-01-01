// Trusted judge runner for Java lessons, executed inside a sandbox container
// (eclipse-temurin:21-jdk-alpine, --network=none, pids/memory capped).
// Compiled into /tmp/_judge by the service at the start of a test run, unless
// the judge's own container still has it from the last one, then invoked as
// `java Runner /work/_payload.json`.
//
// Mirrors lesson-tests.runner.py: reads a payload JSON ({userCode, structure,
// cases}), checks the code's structure via the Compiler Tree API, injects each
// case's values into the lesson's input variables by splicing the
// initializer/rhs source ranges, and/or feeds the case's stdin, compiles and
// runs the program once per case (timing only its own code, see
// TIMER_SOURCE), and streams what it printed to stdout as JSON lines, one case
// at a time, waiting for the server's go-ahead between cases. It judges one
// program: the student's in their own container, or our reference solution in
// the judge's (lesson-tests.service.ts). The solution and the expected outputs
// never enter a student's container: the server compares the two programs'
// outputs on its side.
//
// Divergences from the Python runner, by necessity of the language:
// - "syntax error" covers all compile errors of the pristine user code (Java
//   surfaces semantic errors at compile time, not runtime).
// - Injection targets variable declarations/assignments that are direct
//   statements of a method body, plus field declarations (the closest analog
//   of Python's module-level assignments). A never-declared inject name is
//   skipped, since Java needs a type to prepend a declaration; structure rules and
//   output comparison catch that case anyway.
// - Values are rendered as typed literals using the declared type as a hint
//   (char/long/float; $list -> `new T[]{...}` or `new ArrayList<>(List.of())`;
//   $dict -> LinkedHashMap subclass so iteration order follows insertion).

import com.sun.source.tree.ArrayAccessTree;
import com.sun.source.tree.ArrayTypeTree;
import com.sun.source.tree.AssignmentTree;
import com.sun.source.tree.BlockTree;
import com.sun.source.tree.ClassTree;
import com.sun.source.tree.CompilationUnitTree;
import com.sun.source.tree.DoWhileLoopTree;
import com.sun.source.tree.EnhancedForLoopTree;
import com.sun.source.tree.ExpressionStatementTree;
import com.sun.source.tree.ExpressionTree;
import com.sun.source.tree.ForLoopTree;
import com.sun.source.tree.IdentifierTree;
import com.sun.source.tree.LambdaExpressionTree;
import com.sun.source.tree.ImportTree;
import com.sun.source.tree.LiteralTree;
import com.sun.source.tree.MemberReferenceTree;
import com.sun.source.tree.MemberSelectTree;
import com.sun.source.tree.MethodInvocationTree;
import com.sun.source.tree.MethodTree;
import com.sun.source.tree.NewArrayTree;
import com.sun.source.tree.NewClassTree;
import com.sun.source.tree.ParameterizedTypeTree;
import com.sun.source.tree.Tree;
import com.sun.source.tree.TryTree;
import com.sun.source.tree.TypeParameterTree;
import com.sun.source.tree.VariableTree;
import com.sun.source.tree.WhileLoopTree;
import com.sun.source.util.JavacTask;
import com.sun.source.util.SourcePositions;
import com.sun.source.util.TreePathScanner;
import com.sun.source.util.Trees;
import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.io.StringWriter;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import javax.tools.Diagnostic;
import javax.tools.DiagnosticCollector;
import javax.tools.JavaCompiler;
import javax.tools.JavaFileObject;
import javax.tools.SimpleJavaFileObject;
import javax.tools.StandardJavaFileManager;
import javax.tools.ToolProvider;

public class Runner {
  // Room for a slow but working program on the load test.
  static final int CASE_TIMEOUT_SEC = 10;
  // A load test's output can run to tens of KB (a sorted list of 10^4 numbers).
  static final int OUTPUT_CAP = 1024 * 1024;
  static final Path WORK_ROOT = Path.of("/tmp/_judge_work");
  static final JavaCompiler COMPILER = ToolProvider.getSystemJavaCompiler();

  public static void main(String[] args) throws Exception {
    Object payloadRaw = Json.parse(Files.readString(Path.of(args[0]), StandardCharsets.UTF_8));
    Map<String, Object> payload = asMap(payloadRaw);
    String userCode = (String) payload.get("userCode");
    Map<String, Object> structure = asMap(payload.getOrDefault("structure", new LinkedHashMap<>()));
    List<Object> cases = asList(payload.getOrDefault("cases", new ArrayList<>()));

    // Output protocol, one JSON object per line: a header {syntaxError,
    // structureFailures}, then one line per case, each followed by a reply on
    // stdin (see proceed). A syntax error ends the run after the header.
    resetWorkRoot();

    Parsed user = Parsed.of(userCode);
    if (user.error != null) {
      emit(header(user.error, new ArrayList<>()));
      return;
    }
    List<Object> structureFailures = Structure.check(user, structure);

    // Java surfaces semantic errors (unknown variable, bad types) only at
    // compile time, so compile the pristine user code once so those become the
    // "syntax error" verdict instead of a misleading per-case failure. The
    // compiled classes are cached, so inject-free cases reuse them.
    CompiledCache cache = new CompiledCache();
    Compiled pristine = cache.compile(user);
    if (pristine.error != null) {
      emit(header(pristine.error, new ArrayList<>()));
      return;
    }
    emit(header(null, structureFailures));

    BufferedReader control =
        new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
    for (Object caseRaw : cases) {
      Map<String, Object> testCase = asMap(caseRaw);
      Map<String, Object> inject = asMap(testCase.getOrDefault("inject", new LinkedHashMap<>()));
      String stdin = testCase.get("stdin") instanceof String s ? s : "";
      Compiled userProg = cache.compile(user.withInjected(inject));
      // The pristine user code compiled, so a per-case failure means injection
      // broke it: a spec/solution mismatch on our side, not the student's. The
      // server fails the whole run on it, so there is nothing after.
      if (userProg.error != null) {
        emit(Map.of("injectError", true));
        break;
      }

      Map<String, Object> userRun = runProgram(cache, userProg, stdin);
      emit(Map.of("user", userRun));
      // A hung program would burn 5s on every remaining case too, so stop here.
      if (Boolean.TRUE.equals(userRun.get("timedOut")) || !proceed(control)) break;
    }
  }

  static Map<String, Object> header(String syntaxError, List<Object> structureFailures) {
    Map<String, Object> header = new LinkedHashMap<>();
    header.put("syntaxError", syntaxError);
    header.put("structureFailures", structureFailures);
    return header;
  }

  static void emit(Object line) {
    System.out.println(Json.write(line));
    System.out.flush();
  }

  /**
   * Lockstep with the server: after each case line it compares the outputs and
   * answers "next" or "stop" (stop at the first failing case). EOF (the server
   * went away) also stops.
   */
  static boolean proceed(BufferedReader control) throws IOException {
    String reply = control.readLine();
    return reply != null && reply.strip().equals("next");
  }

  static void resetWorkRoot() throws IOException {
    if (Files.exists(WORK_ROOT)) {
      try (var walk = Files.walk(WORK_ROOT)) {
        walk.sorted(Comparator.reverseOrder())
            .forEach(
                p -> {
                  try {
                    Files.delete(p);
                  } catch (IOException ignored) {
                    // best-effort cleanup; stale files only waste tmpfs space
                  }
                });
      }
    }
    Files.createDirectories(WORK_ROOT);
  }

  @SuppressWarnings("unchecked")
  static Map<String, Object> asMap(Object o) {
    return o instanceof Map ? (Map<String, Object>) o : new LinkedHashMap<>();
  }

  @SuppressWarnings("unchecked")
  static List<Object> asList(Object o) {
    return o instanceof List ? (List<Object>) o : new ArrayList<>();
  }

  // ---------------------------------------------------------------- parsing

  static class StringSource extends SimpleJavaFileObject {
    final String code;

    StringSource(String className, String code) {
      super(URI.create("string:///" + className + ".java"), Kind.SOURCE);
      this.code = code;
    }

    @Override
    public CharSequence getCharContent(boolean ignoreEncodingErrors) {
      return code;
    }
  }

  /** One eligible injection point: a declaration initializer or an assignment rhs. */
  // inMain: a direct statement of main's body. Once a name has one there, only
  // those take the case's values, so a field or a helper's local of the same
  // name (int customers = 0; in a class) keeps its own.
  record InjectPoint(String name, String type, long start, long end, boolean inMain) {}

  /** A parsed program: source, syntax verdict, structure facts, injection points. */
  static class Parsed {
    String source;
    String error; // first parse error, or null
    String mainClass = "Main";
    final List<InjectPoint> points = new ArrayList<>();
    // A call counts by its bare name and by its class's, Arrays.sort as both sort and
    // Arrays.sort. A forbid reads what javac resolves instead (Structure.Reached).
    final java.util.Set<String> callNames = new java.util.HashSet<>();
    // Bare-name calls, and the classes a static import brings every member of (import static
    // java.util.Arrays.*): such a call to a method the student doesn't define is that class's.
    final java.util.Set<String> bareCalls = new java.util.HashSet<>();
    final java.util.Set<String> staticOwners = new java.util.HashSet<>();
    final java.util.Set<String> variableNames = new java.util.HashSet<>();
    final java.util.Set<String> methodNames = new java.util.HashSet<>();
    // A method that calls itself somewhere in its own body, and the names of those that do.
    boolean hasRecursion;
    final java.util.Set<String> recursiveMethods = new java.util.HashSet<>();
    final java.util.Set<Long> intLiterals = new java.util.HashSet<>();
    final List<String> comments = new ArrayList<>();
    // Loop statements seen, by spec name: "for" (for-each included), "while", "do_while".
    final java.util.Set<String> loopTypes = new java.util.HashSet<>();
    // Kinds that are simply there or not (if, switch, try, nested_loop, extends, ...).
    final java.util.Set<String> facts = new java.util.HashSet<>();
    final java.util.Set<String> operators = new java.util.HashSet<>();
    final java.util.Set<String> modifiers = new java.util.HashSet<>();
    // Classes and records of the student's own: every one but the class holding main.
    final java.util.Set<String> ownClasses = new java.util.HashSet<>();
    // Types instantiated with new, generics and package stripped.
    final java.util.Set<String> newTypes = new java.util.HashSet<>();

    // javac's tree drops comments, so they're collected lexically: walk the
    // source skipping string/char literals (and text blocks), record // and
    // /* */ comment bodies.
    void collectComments() {
      int i = 0;
      int n = source.length();
      while (i < n) {
        char c = source.charAt(i);
        if (c == '"' && i + 2 < n && source.charAt(i + 1) == '"' && source.charAt(i + 2) == '"') {
          i += 3; // text block
          while (i + 2 < n
              && !(source.charAt(i) == '"'
                  && source.charAt(i + 1) == '"'
                  && source.charAt(i + 2) == '"')) {
            i++;
          }
          i = Math.min(i + 3, n);
        } else if (c == '"' || c == '\'') {
          i++;
          while (i < n && source.charAt(i) != c) {
            if (source.charAt(i) == '\\') i++;
            i++;
          }
          i++;
        } else if (c == '/' && i + 1 < n && source.charAt(i + 1) == '/') {
          int end = source.indexOf('\n', i);
          if (end < 0) end = n;
          comments.add(source.substring(i + 2, end));
          i = end;
        } else if (c == '/' && i + 1 < n && source.charAt(i + 1) == '*') {
          int end = source.indexOf("*/", i + 2);
          if (end < 0) end = n;
          comments.add(source.substring(i + 2, Math.min(end, n)));
          i = Math.min(end + 2, n);
        } else {
          i++;
        }
      }
    }

    static Parsed of(String source) {
      Parsed parsed = new Parsed();
      parsed.source = source;
      DiagnosticCollector<JavaFileObject> diags = new DiagnosticCollector<>();
      // -Xjcov makes javac record end positions, needed to splice initializers.
      JavacTask task =
          (JavacTask)
              COMPILER.getTask(
                  new StringWriter(),
                  null,
                  diags,
                  List.of("-Xjcov"),
                  null,
                  List.of(new StringSource("Main", source)));
      Iterable<? extends CompilationUnitTree> units;
      try {
        units = task.parse();
      } catch (Exception e) {
        parsed.error = "parse failed: " + e.getMessage();
        return parsed;
      }
      for (Diagnostic<? extends JavaFileObject> d : diags.getDiagnostics()) {
        if (d.getKind() == Diagnostic.Kind.ERROR) {
          parsed.error = "line " + d.getLineNumber() + ": " + d.getMessage(Locale.ENGLISH);
          return parsed;
        }
      }
      Trees trees = Trees.instance(task);
      SourcePositions positions = trees.getSourcePositions();
      for (CompilationUnitTree unit : units) {
        parsed.scan(unit, positions);
      }
      for (CompilationUnitTree unit : units) {
        parsed.collectFacts(unit);
      }
      parsed.collectComments();
      return parsed;
    }

    void scan(CompilationUnitTree unit, SourcePositions positions) {
      Map<String, String> declaredTypes = new LinkedHashMap<>();
      new TreePathScanner<Void, Void>() {
        @Override
        public Void visitClass(ClassTree node, Void unused) {
          if (mainClass.equals("Main") && node.getMembers() != null) {
            for (Tree member : node.getMembers()) {
              if (member instanceof MethodTree m && m.getName().contentEquals("main")) {
                mainClass = node.getSimpleName().toString();
              }
            }
          }
          enclosingClasses.push(node.getSimpleName().toString());
          try {
            return super.visitClass(node, unused);
          } finally {
            enclosingClasses.pop();
          }
        }

        @Override
        public Void visitMethod(MethodTree node, Void unused) {
          methodNames.add(node.getName().toString());
          String key =
              enclosingClasses.peek() + "." + node.getName() + "/" + node.getParameters().size();
          methodsByArity.merge(key, 1, Integer::sum);
          enclosingMethods.push(key);
          try {
            return super.visitMethod(node, unused);
          } finally {
            enclosingMethods.pop();
          }
        }

        private final java.util.ArrayDeque<String> enclosingClasses = new java.util.ArrayDeque<>();
        private final java.util.ArrayDeque<String> enclosingMethods = new java.util.ArrayDeque<>();
        private final Map<String, Integer> methodsByArity = new java.util.HashMap<>();
        private final java.util.Set<String> selfCalls = new java.util.HashSet<>();

        @Override
        public Void visitMethodInvocation(MethodInvocationTree node, Void unused) {
          ExpressionTree select = node.getMethodSelect();
          if (select instanceof IdentifierTree id) {
            callNames.add(id.getName().toString());
            bareCalls.add(id.getName().toString());
          }
          if (select instanceof MemberSelectTree ms) {
            callNames.add(ms.getIdentifier().toString());
            String owner = lastName(ms.getExpression());
            if (owner != null) callNames.add(owner + "." + ms.getIdentifier());
          }
          // A method calls itself by its bare name, through this. or through its
          // own class's name (Main.open), with as many arguments as it takes:
          // name.equals(...) on a field, an overload with another arity or a
          // method of another class is a different method, and with an
          // overload of the same arity in its class it can't be told apart
          // without types.
          String called =
              select instanceof IdentifierTree id
                  ? id.getName().toString()
                  : select instanceof MemberSelectTree ms
                          && ms.getExpression() instanceof IdentifierTree target
                          && (target.getName().contentEquals("this")
                              || target.getName().contentEquals(enclosingClasses.peek()))
                      ? ms.getIdentifier().toString()
                      : null;
          String key = enclosingClasses.peek() + "." + called + "/" + node.getArguments().size();
          if (called != null && key.equals(enclosingMethods.peek())) selfCalls.add(key);
          return super.visitMethodInvocation(node, unused);
        }

        @Override
        public Void visitMemberReference(MemberReferenceTree node, Void unused) {
          // Arrays::sort and ArrayDeque::new hand a method or a constructor out to be called
          // elsewhere, so they count as calls to it.
          // ArrayDeque<Integer>::new names its type with the generics, like new ArrayDeque<>().
          ExpressionTree qualifier = node.getQualifierExpression();
          String owner =
              qualifier instanceof ParameterizedTypeTree ? simpleType(qualifier) : lastName(qualifier);
          String name = node.getName().toString();
          if (name.equals("<init>")) {
            if (owner != null) callNames.add(owner);
          } else {
            callNames.add(name);
            if (owner != null) callNames.add(owner + "." + name);
          }
          return super.visitMemberReference(node, unused);
        }

        @Override
        public Void visitImport(ImportTree node, Void unused) {
          // import static java.util.Arrays.sort makes a bare sort(a) Arrays.sort.
          if (node.isStatic() && node.getQualifiedIdentifier() instanceof MemberSelectTree ms) {
            String owner = lastName(ms.getExpression());
            if (owner != null && ms.getIdentifier().contentEquals("*")) staticOwners.add(owner);
            else if (owner != null) callNames.add(owner + "." + ms.getIdentifier());
          }
          return super.visitImport(node, unused);
        }

        @Override
        public Void visitNewClass(NewClassTree node, Void unused) {
          // `new Player(...)` counts as a call to `Player` so OOP lessons can
          // require object creation via { kind: "call", name: "<ClassName>" }.
          // new HashMap<>() and new java.util.ArrayList<String>() count as HashMap / ArrayList.
          if (node.getIdentifier() != null) {
            String type = simpleType(node.getIdentifier());
            callNames.add(type);
            newTypes.add(type);
          }
          return super.visitNewClass(node, unused);
        }

        @Override
        public Void visitVariable(VariableTree node, Void unused) {
          String name = node.getName().toString();
          Tree parent = getCurrentPath().getParentPath().getLeaf();
          // Params (parent = MethodTree) are not "variables" for structure rules.
          if (!(parent instanceof MethodTree)) variableNames.add(name);
          // `var` declarations have a null type tree.
          String type = node.getType() == null ? "" : node.getType().toString();
          declaredTypes.put(name, type);
          if (node.getInitializer() != null && isEligible(parent)) {
            long start = positions.getStartPosition(unit, node.getInitializer());
            long end = positions.getEndPosition(unit, node.getInitializer());
            if (start >= 0 && end > start) {
              points.add(new InjectPoint(name, type, start, end, inMain(parent)));
            }
          }
          return super.visitVariable(node, unused);
        }

        @Override
        public Void visitAssignment(AssignmentTree node, Void unused) {
          if (node.getVariable() instanceof IdentifierTree id) {
            String name = id.getName().toString();
            variableNames.add(name);
            Tree parent = getCurrentPath().getParentPath().getLeaf();
            if (parent instanceof ExpressionStatementTree
                && isEligible(getCurrentPath().getParentPath().getParentPath().getLeaf())) {
              long start = positions.getStartPosition(unit, node.getExpression());
              long end = positions.getEndPosition(unit, node.getExpression());
              if (start >= 0 && end > start) {
                points.add(
                    new InjectPoint(
                        name,
                        declaredTypes.get(name),
                        start,
                        end,
                        inMain(getCurrentPath().getParentPath().getParentPath().getLeaf())));
              }
            }
          }
          return super.visitAssignment(node, unused);
        }

        // Direct statements of a method body, or fields: the Java analog of
        // Python's module-level assignments. Nested blocks (if/loop bodies)
        // are deliberately not injectable, same as Python.
        private boolean isEligible(Tree parent) {
          if (parent instanceof ClassTree) return true;
          if (parent instanceof BlockTree) {
            Tree grandparent = findParentOf(parent);
            return grandparent instanceof MethodTree;
          }
          return false;
        }

        private boolean inMain(Tree parent) {
          // Methods are keyed Class.name/arity, so main is Main.main/1.
          String method = enclosingMethods.peek();
          return parent instanceof BlockTree
              && method != null
              && method.substring(method.lastIndexOf('.') + 1).startsWith("main/");
        }

        private Tree findParentOf(Tree tree) {
          var path = getCurrentPath();
          while (path != null && path.getLeaf() != tree) path = path.getParentPath();
          return path != null && path.getParentPath() != null
              ? path.getParentPath().getLeaf()
              : null;
        }

        @Override
        public Void visitForLoop(ForLoopTree node, Void unused) {
          loopTypes.add("for");
          return super.visitForLoop(node, unused);
        }

        @Override
        public Void visitEnhancedForLoop(EnhancedForLoopTree node, Void unused) {
          loopTypes.add("for");
          return super.visitEnhancedForLoop(node, unused);
        }

        @Override
        public Void visitWhileLoop(WhileLoopTree node, Void unused) {
          loopTypes.add("while");
          return super.visitWhileLoop(node, unused);
        }

        @Override
        public Void visitDoWhileLoop(DoWhileLoopTree node, Void unused) {
          loopTypes.add("do_while");
          return super.visitDoWhileLoop(node, unused);
        }

        @Override
        public Void visitLiteral(LiteralTree node, Void unused) {
          if (node.getValue() instanceof Integer i) intLiterals.add(i.longValue());
          if (node.getValue() instanceof Long l) intLiterals.add(l);
          // A forbidden constant can't hide in a string either: "58 64".
          if (node.getValue() instanceof String text) {
            java.util.regex.Matcher digits = java.util.regex.Pattern.compile("\\d+").matcher(text);
            while (digits.find()) {
              String run = digits.group();
              if (run.length() <= 18) intLiterals.add(Long.parseLong(run));
            }
          }
          return super.visitLiteral(node, unused);
        }

        @Override
        public Void visitCompilationUnit(CompilationUnitTree node, Void unused) {
          super.visitCompilationUnit(node, unused);
          for (String key : selfCalls) {
            if (methodsByArity.get(key) == 1) {
              hasRecursion = true;
              recursiveMethods.add(key.substring(key.lastIndexOf('.') + 1, key.indexOf('/')));
            }
          }
          for (String owner : staticOwners) {
            for (String call : bareCalls) {
              if (!methodNames.contains(call)) callNames.add(owner + "." + call);
            }
          }
          return null;
        }
      }.scan(unit, null);
      points.sort(Comparator.comparingLong(InjectPoint::start));
    }

    // The simple name a qualifier ends in: Arrays and java.util.Arrays are both Arrays.
    static String lastName(Tree qualifier) {
      if (qualifier instanceof IdentifierTree id) return id.getName().toString();
      if (qualifier instanceof MemberSelectTree ms) return ms.getIdentifier().toString();
      return null;
    }

    static String simpleType(Tree type) {
      String text = type.toString();
      int generic = text.indexOf('<');
      if (generic >= 0) text = text.substring(0, generic);
      return text.substring(text.lastIndexOf('.') + 1).trim();
    }

    static final Map<Tree.Kind, String> OPERATORS = new java.util.EnumMap<>(Tree.Kind.class);

    static {
      Object[][] table = {
        {"&&", Tree.Kind.CONDITIONAL_AND}, {"||", Tree.Kind.CONDITIONAL_OR},
        {"!", Tree.Kind.LOGICAL_COMPLEMENT}, {"~", Tree.Kind.BITWISE_COMPLEMENT},
        {"&", Tree.Kind.AND, Tree.Kind.AND_ASSIGNMENT}, {"|", Tree.Kind.OR, Tree.Kind.OR_ASSIGNMENT},
        {"^", Tree.Kind.XOR, Tree.Kind.XOR_ASSIGNMENT},
        {"<<", Tree.Kind.LEFT_SHIFT, Tree.Kind.LEFT_SHIFT_ASSIGNMENT},
        {">>", Tree.Kind.RIGHT_SHIFT, Tree.Kind.RIGHT_SHIFT_ASSIGNMENT},
        {">>>", Tree.Kind.UNSIGNED_RIGHT_SHIFT, Tree.Kind.UNSIGNED_RIGHT_SHIFT_ASSIGNMENT},
        {"+", Tree.Kind.PLUS, Tree.Kind.PLUS_ASSIGNMENT, Tree.Kind.UNARY_PLUS},
        {"-", Tree.Kind.MINUS, Tree.Kind.MINUS_ASSIGNMENT, Tree.Kind.UNARY_MINUS},
        {"*", Tree.Kind.MULTIPLY, Tree.Kind.MULTIPLY_ASSIGNMENT},
        {"/", Tree.Kind.DIVIDE, Tree.Kind.DIVIDE_ASSIGNMENT},
        {"%", Tree.Kind.REMAINDER, Tree.Kind.REMAINDER_ASSIGNMENT},
        {"==", Tree.Kind.EQUAL_TO}, {"!=", Tree.Kind.NOT_EQUAL_TO}, {"<", Tree.Kind.LESS_THAN},
        {"<=", Tree.Kind.LESS_THAN_EQUAL}, {">", Tree.Kind.GREATER_THAN},
        {">=", Tree.Kind.GREATER_THAN_EQUAL},
        {"++", Tree.Kind.PREFIX_INCREMENT, Tree.Kind.POSTFIX_INCREMENT},
        {"--", Tree.Kind.PREFIX_DECREMENT, Tree.Kind.POSTFIX_DECREMENT},
      };
      for (Object[] row : table) {
        for (int i = 1; i < row.length; i++) OPERATORS.put((Tree.Kind) row[i], (String) row[0]);
      }
    }

    static final Map<Tree.Kind, String> STATEMENT_FACTS =
        Map.of(
            Tree.Kind.IF, "if",
            Tree.Kind.SWITCH, "switch",
            Tree.Kind.SWITCH_EXPRESSION, "switch",
            Tree.Kind.BREAK, "break",
            Tree.Kind.CONTINUE, "continue",
            Tree.Kind.TRY, "try",
            Tree.Kind.INSTANCE_OF, "instanceof",
            Tree.Kind.TYPE_CAST, "cast",
            Tree.Kind.INTERFACE, "interface",
            Tree.Kind.ENUM, "enum");

    // Kinds a single node shows by its shape: a ternary, a switch that gives a value, a lambda,
    // a 2D array (its type, a new int[3][4], or grid[i][j]), a throw, a try with resources...
    static String shapeFact(Tree tree) {
      switch (tree.getKind()) {
        case CONDITIONAL_EXPRESSION:
          return "ternary";
        case SWITCH_EXPRESSION:
          return "switch_expression";
        case LAMBDA_EXPRESSION:
          return "lambda";
        case MEMBER_REFERENCE:
          return "method_reference";
        case THROW:
          return "throw";
        case SYNCHRONIZED:
          return "synchronized";
        case RECORD:
          return "record";
        case EXTENDS_WILDCARD:
        case SUPER_WILDCARD:
          return "bounded_type";
        case TYPE_PARAMETER:
          return ((TypeParameterTree) tree).getBounds().isEmpty() ? null : "bounded_type";
        case TRY:
          return ((TryTree) tree).getResources().isEmpty() ? null : "try_resources";
        case NEW_CLASS:
          return ((NewClassTree) tree).getClassBody() == null ? null : "anonymous_class";
        case ARRAY_TYPE:
          return ((ArrayTypeTree) tree).getType().getKind() == Tree.Kind.ARRAY_TYPE ? "array_2d" : null;
        case ARRAY_ACCESS:
          return ((ArrayAccessTree) tree).getExpression().getKind() == Tree.Kind.ARRAY_ACCESS
              ? "array_2d"
              : null;
        case NEW_ARRAY:
          {
            NewArrayTree array = (NewArrayTree) tree;
            boolean nested =
                array.getInitializers() != null
                    && array.getInitializers().stream()
                        .anyMatch(e -> e.getKind() == Tree.Kind.NEW_ARRAY);
            return array.getDimensions().size() > 1 || nested ? "array_2d" : null;
          }
        default:
          return null;
      }
    }

    static final java.util.Set<Tree.Kind> LOOP_KINDS =
        java.util.EnumSet.of(
            Tree.Kind.FOR_LOOP,
            Tree.Kind.ENHANCED_FOR_LOOP,
            Tree.Kind.WHILE_LOOP,
            Tree.Kind.DO_WHILE_LOOP);

    // Second pass, once mainClass is known: statement kinds, operators,
    // modifiers and the student's own classes (who extends whom, which
    // methods each declares, for override and overload).
    void collectFacts(CompilationUnitTree unit) {
      Map<String, String> parents = new LinkedHashMap<>();
      Map<String, java.util.Set<String>> methodsOf = new LinkedHashMap<>();
      new TreePathScanner<Void, Void>() {
        int loopDepth;

        @Override
        public Void scan(Tree tree, Void unused) {
          if (tree == null) return null;
          String fact = STATEMENT_FACTS.get(tree.getKind());
          if (fact != null) facts.add(fact);
          String shape = shapeFact(tree);
          if (shape != null) facts.add(shape);
          String op = OPERATORS.get(tree.getKind());
          if (op != null) operators.add(op);
          boolean loop = LOOP_KINDS.contains(tree.getKind());
          if (loop && loopDepth > 0) facts.add("nested_loop");
          if (loop) loopDepth++;
          try {
            return super.scan(tree, unused);
          } finally {
            if (loop) loopDepth--;
          }
        }

        @Override
        public Void visitClass(ClassTree node, Void unused) {
          String name = node.getSimpleName().toString();
          boolean isClass =
              node.getKind() == Tree.Kind.CLASS || node.getKind() == Tree.Kind.RECORD;
          if (isClass && !name.isEmpty() && !name.equals(mainClass)) ownClasses.add(name);
          if (node.getExtendsClause() != null) {
            facts.add("extends");
            parents.put(name, simpleType(node.getExtendsClause()));
          }
          if (!node.getImplementsClause().isEmpty()) facts.add("implements");
          if (!node.getTypeParameters().isEmpty()) facts.add("generic_class");
          // An inner class belongs to an object of the class around it; a static nested one
          // (how single-file Java holds its classes), a record, enum or interface doesn't, nor
          // does a class inside an interface, static without saying so. A class declared in a
          // method is an inner class too, but the lesson teaches the member kind.
          Tree around = getCurrentPath().getParentPath().getLeaf();
          if (node.getKind() == Tree.Kind.CLASS
              && around instanceof ClassTree outer
              && (outer.getKind() == Tree.Kind.CLASS
                  || outer.getKind() == Tree.Kind.ENUM
                  || outer.getKind() == Tree.Kind.RECORD)
              && !node.getModifiers().getFlags().contains(javax.lang.model.element.Modifier.STATIC)) {
            facts.add("inner_class");
          }
          // A static nested class is how single-file Java holds its classes,
          // so it doesn't count as using static.
          for (var m : node.getModifiers().getFlags()) {
            if (m != javax.lang.model.element.Modifier.STATIC) modifiers.add(m.toString());
          }
          java.util.Set<String> declared = new java.util.HashSet<>();
          for (Tree member : node.getMembers()) {
            if (member instanceof MethodTree m && !m.getName().contentEquals("<init>")) {
              if (!declared.add(m.getName().toString())) facts.add("overload");
            }
          }
          methodsOf.put(name, declared);
          return super.visitClass(node, unused);
        }

        @Override
        public Void visitMethod(MethodTree node, Void unused) {
          // Every helper method next to main has to be static, and making one
          // private hides nothing, so only a method of the student's own class
          // shows they chose static or private.
          Tree owner = getCurrentPath().getParentPath().getLeaf();
          boolean besideMain =
              owner instanceof ClassTree c && c.getSimpleName().contentEquals(mainClass);
          if (!node.getName().contentEquals("main")) {
            for (var m : node.getModifiers().getFlags()) {
              boolean helperFlag =
                  m == javax.lang.model.element.Modifier.STATIC
                      || m == javax.lang.model.element.Modifier.PRIVATE;
              if (!(besideMain && helperFlag)) modifiers.add(m.toString());
            }
          }
          for (var a : node.getModifiers().getAnnotations()) {
            if (simpleType(a.getAnnotationType()).equals("Override")) facts.add("override");
          }
          // main's own declaration shows none of these: String... args, throws Exception or a
          // synchronized main leaves the student's own methods as they were.
          if (besideMain && node.getName().contentEquals("main")) {
            return super.visitMethod(node, unused);
          }
          if (!node.getTypeParameters().isEmpty()) facts.add("generic_method");
          if (!node.getThrows().isEmpty()) facts.add("throws");
          if (node.getModifiers().getFlags().contains(javax.lang.model.element.Modifier.SYNCHRONIZED)) {
            facts.add("synchronized");
          }
          // javac prints a varargs parameter with its dots: int... values.
          List<? extends VariableTree> params = node.getParameters();
          if (!params.isEmpty() && params.get(params.size() - 1).toString().contains("...")) {
            facts.add("varargs");
          }
          return super.visitMethod(node, unused);
        }

        @Override
        public Void visitVariable(VariableTree node, Void unused) {
          // A field next to main has to be static to be used from it, as a
          // helper method does, so static or private there doesn't count either.
          Tree parent = getCurrentPath().getParentPath().getLeaf();
          boolean besideMain =
              parent instanceof ClassTree c && c.getSimpleName().contentEquals(mainClass);
          if (!(parent instanceof MethodTree)) {
            for (var m : node.getModifiers().getFlags()) {
              boolean helperFlag =
                  m == javax.lang.model.element.Modifier.STATIC
                      || m == javax.lang.model.element.Modifier.PRIVATE;
              if (!(besideMain && helperFlag)) modifiers.add(m.toString());
            }
          }
          return super.visitVariable(node, unused);
        }
      }.scan(unit, null);
      // Overriding without @Override still overrides: a class redeclaring a
      // method its own parent class declares.
      for (Map.Entry<String, String> e : parents.entrySet()) {
        java.util.Set<String> mine = methodsOf.getOrDefault(e.getKey(), java.util.Set.of());
        java.util.Set<String> parentMethods = methodsOf.get(e.getValue());
        if (parentMethods != null && mine.stream().anyMatch(parentMethods::contains)) {
          facts.add("override");
        }
      }
    }

    /** Splices the case's values into this program's injection points. */
    Injected withInjected(Map<String, Object> inject) {
      if (inject.isEmpty()) return new Injected(source, mainClass);
      Map<String, List<Object>> remaining = new LinkedHashMap<>();
      for (Map.Entry<String, Object> e : inject.entrySet()) {
        // A bare JSON array = per-occurrence values (reassignment lessons);
        // a whole list is spelled { "$list": [...] }, same as Python.
        if (e.getValue() instanceof List<?> list) {
          remaining.put(e.getKey(), new ArrayList<>(list));
        } else {
          List<Object> single = new ArrayList<>();
          single.add(e.getValue());
          remaining.put(e.getKey(), single);
        }
      }
      record Splice(long start, long end, String text) {}
      List<Splice> splices = new ArrayList<>();
      java.util.Set<String> inMain = new java.util.HashSet<>();
      for (InjectPoint point : points) if (point.inMain()) inMain.add(point.name());
      for (InjectPoint point : points) {
        if (!point.inMain() && inMain.contains(point.name())) continue;
        List<Object> values = remaining.get(point.name());
        if (values == null || values.isEmpty()) continue;
        splices.add(new Splice(point.start(), point.end(), Render.value(values.remove(0), point.type())));
      }
      StringBuilder out = new StringBuilder(source);
      for (int i = splices.size() - 1; i >= 0; i--) {
        Splice s = splices.get(i);
        out.replace((int) s.start(), (int) s.end(), s.text());
      }
      return new Injected(out.toString(), mainClass);
    }
  }

  record Injected(String source, String mainClass) {}

  // ------------------------------------------------------- structure checks

  static class Structure {
    static List<Object> check(Parsed parsed, Map<String, Object> structure) {
      List<Object> failures = new ArrayList<>();
      for (Object rule : asList(structure.getOrDefault("requires", new ArrayList<>()))) {
        if (!holds(parsed, asMap(rule))) failures.add(failure("require", rule));
      }
      Reached reached = null;
      for (Object raw : asList(structure.getOrDefault("forbids", new ArrayList<>()))) {
        Map<String, Object> rule = asMap(raw);
        boolean holds;
        if ("call".equals(rule.get("kind")) && rule.get("name") instanceof String name) {
          // Resolved once per program, for every call it forbids. A program that doesn't
          // compile stops on its compile error, whatever its structure.
          if (reached == null) reached = Reached.of(parsed);
          holds = reached.compiled ? reached.dynamic || reached.names.contains(name) : holds(parsed, rule);
        } else {
          holds = holds(parsed, rule);
        }
        if (holds) failures.add(failure("forbid", rule));
      }
      return failures;
    }

    // What the program reaches of the library, as javac itself resolves every name: a method by
    // its name and its class's (sort and Arrays.sort), a class it builds, extends or names
    // (LinkedList). A name that resolves to the student's own method or class is theirs from
    // wherever it is called (bare, through this, an object, a static import of the same name
    // elsewhere); one their class inherits from the library, or a static import brings in, is
    // the library's.
    static final class Reached {
      boolean compiled;
      final java.util.Set<String> names = new java.util.HashSet<>();
      // Reflection, another program or code compiled at run time can reach any method by a name
      // built as the program runs.
      boolean dynamic;

      static final List<String> DYNAMIC_PACKAGES =
          List.of(
              "java.lang.reflect.",
              "java.lang.invoke.",
              "java.lang.classfile.",
              "jdk.jshell.",
              "jdk.internal.",
              "javax.tools.",
              "javax.script.",
              "sun.misc.");
      static final java.util.Set<String> DYNAMIC_CLASSES =
          java.util.Set.of(
              "java.lang.ClassLoader",
              "java.net.URLClassLoader",
              "java.lang.ProcessBuilder",
              "java.lang.Process",
              "java.lang.ProcessHandle");
      static final java.util.Set<String> CLASS_LOOKUPS =
          java.util.Set.of(
              "forName",
              "getMethod",
              "getMethods",
              "getDeclaredMethod",
              "getDeclaredMethods",
              "getConstructor",
              "getConstructors",
              "getDeclaredConstructor",
              "getDeclaredConstructors",
              "newInstance",
              "getClassLoader");

      static Reached of(Parsed parsed) {
        Reached reached = new Reached();
        DiagnosticCollector<JavaFileObject> diags = new DiagnosticCollector<>();
        JavacTask task =
            (JavacTask)
                COMPILER.getTask(
                    new StringWriter(),
                    null,
                    diags,
                    List.of("-proc:none"),
                    null,
                    List.of(new StringSource(parsed.mainClass, parsed.source)));
        Iterable<? extends CompilationUnitTree> units;
        try {
          units = task.parse();
          task.analyze();
        } catch (Exception e) {
          return reached;
        }
        for (Diagnostic<? extends JavaFileObject> d : diags.getDiagnostics()) {
          if (d.getKind() == Diagnostic.Kind.ERROR) return reached;
        }
        reached.compiled = true;
        Trees trees = Trees.instance(task);
        reached.trees = trees;
        for (CompilationUnitTree unit : units) {
          new TreePathScanner<Void, Void>() {
            // An import alone reaches nothing; what it brings in is resolved where it is used.
            @Override
            public Void visitImport(ImportTree node, Void unused) {
              return null;
            }

            @Override
            public Void visitIdentifier(IdentifierTree node, Void unused) {
              reached.note(trees.getElement(getCurrentPath()));
              return super.visitIdentifier(node, unused);
            }

            @Override
            public Void visitMemberSelect(MemberSelectTree node, Void unused) {
              reached.note(trees.getElement(getCurrentPath()));
              return super.visitMemberSelect(node, unused);
            }

            @Override
            public Void visitMemberReference(MemberReferenceTree node, Void unused) {
              reached.note(trees.getElement(getCurrentPath()));
              reached.noteType(trees.getTypeMirror(getCurrentPath()));
              return super.visitMemberReference(node, unused);
            }

            @Override
            public Void visitNewClass(NewClassTree node, Void unused) {
              reached.note(trees.getElement(getCurrentPath()));
              return super.visitNewClass(node, unused);
            }

            // A lambda is an object of the interface it is handed out as: (a, b) -> a - b given
            // to sort is a Comparator, though the word appears nowhere.
            @Override
            public Void visitLambdaExpression(LambdaExpressionTree node, Void unused) {
              reached.noteType(trees.getTypeMirror(getCurrentPath()));
              return super.visitLambdaExpression(node, unused);
            }
          }.scan(unit, null);
        }
        return reached;
      }

      Trees trees;

      void note(javax.lang.model.element.Element element) {
        // The student's own code has a tree here; the library's doesn't.
        if (element == null || trees.getPath(element) != null) return;
        javax.lang.model.element.ElementKind kind = element.getKind();
        if (kind == javax.lang.model.element.ElementKind.METHOD
            || kind == javax.lang.model.element.ElementKind.CONSTRUCTOR) {
          if (!(element.getEnclosingElement()
              instanceof javax.lang.model.element.TypeElement owner)) {
            return;
          }
          String type = owner.getSimpleName().toString();
          String method = element.getSimpleName().toString();
          if (kind == javax.lang.model.element.ElementKind.CONSTRUCTOR) {
            noteClass(owner);
          } else {
            names.add(method);
            names.add(type + "." + method);
          }
          dynamic |= dynamic(owner.getQualifiedName().toString(), method);
        } else if (element instanceof javax.lang.model.element.TypeElement type) {
          noteClass(type);
        }
      }

      // A library class counts with every class above it: a Stack is a Vector.
      void noteClass(javax.lang.model.element.TypeElement type) {
        if (!names.add(type.getSimpleName().toString())) return;
        dynamic |= dynamic(type.getQualifiedName().toString(), null);
        noteType(type.getSuperclass());
        for (javax.lang.model.type.TypeMirror parent : type.getInterfaces()) noteType(parent);
      }

      void noteType(javax.lang.model.type.TypeMirror type) {
        if (type instanceof javax.lang.model.type.DeclaredType declared
            && declared.asElement() instanceof javax.lang.model.element.TypeElement element
            && trees.getPath(element) == null) {
          noteClass(element);
        }
      }

      static boolean dynamic(String type, String method) {
        if (DYNAMIC_PACKAGES.stream().anyMatch(type::startsWith)) return true;
        if (DYNAMIC_CLASSES.contains(type)) return true;
        return method != null
            && ((type.equals("java.lang.Class") && CLASS_LOOKUPS.contains(method))
                || (type.equals("java.lang.Runtime") && method.equals("exec")));
      }
    }

    static Map<String, Object> failure(String type, Object rule) {
      Map<String, Object> f = new LinkedHashMap<>();
      f.put("type", type);
      f.put("rule", rule);
      return f;
    }

    static boolean holds(Parsed parsed, Map<String, Object> rule) {
      String kind = rule.get("kind") instanceof String s ? s : "";
      String name = rule.get("name") instanceof String s ? s : "";
      switch (kind) {
        case "call":
          return parsed.callNames.contains(name);
        case "variable":
          return parsed.variableNames.contains(name);
        case "function":
          // Unnamed: any method of the student's own; main and constructors don't count.
          if (name.isEmpty()) {
            return parsed.methodNames.stream().anyMatch(m -> !m.equals("main") && !m.equals("<init>"));
          }
          return parsed.methodNames.contains(name);
        case "recursion":
          return name.isEmpty() ? parsed.hasRecursion : parsed.recursiveMethods.contains(name);
        case "if", "switch", "break", "continue", "try", "nested_loop", "instanceof", "cast",
            "interface", "enum", "extends", "implements", "override", "overload", "ternary",
            "switch_expression", "lambda", "method_reference", "throw", "throws", "synchronized",
            "record", "generic_class", "generic_method", "bounded_type", "try_resources",
            "anonymous_class", "inner_class", "array_2d", "varargs":
          return parsed.facts.contains(kind);
        case "operator":
          return parsed.operators.contains(name);
        case "modifier":
          return parsed.modifiers.contains(name);
        case "class":
          return name.isEmpty() ? !parsed.ownClasses.isEmpty() : parsed.ownClasses.contains(name);
        case "object":
          return parsed.newTypes.stream().anyMatch(parsed.ownClasses::contains);
        case "loop":
          {
            String type = rule.get("type") instanceof String s ? s : "";
            return type.isEmpty() ? !parsed.loopTypes.isEmpty() : parsed.loopTypes.contains(type);
          }
        case "int_literal":
          for (Object v : asList(rule.getOrDefault("values", new ArrayList<>()))) {
            if (v instanceof Long l && parsed.intLiterals.contains(l)) return true;
          }
          return false;
        case "comment":
          {
            String rawNeedle = rule.get("contains") instanceof String s ? s : "";
            String needle = rawNeedle.replaceAll("\\s+", "");
            for (String comment : parsed.comments) {
              if (needle.isEmpty() || comment.replaceAll("\\s+", "").contains(needle)) return true;
            }
            return false;
          }
        default:
          // Unknown kinds behave like the Python runner: a require passes, a
          // forbid always fires (so a typo'd spec is caught while authoring).
          return true;
      }
    }
  }

  // ------------------------------------------------------- value rendering

  static class Render {
    /** Renders a JSON inject value as a Java literal, guided by the declared type. */
    static String value(Object v, String declaredType) {
      String type = declaredType == null ? "" : declaredType;
      if (v instanceof Map<?, ?> m && m.containsKey("$list")) {
        return list(Runner.asList(m.get("$list")), type);
      }
      if (v instanceof Map<?, ?> m && m.containsKey("$dict")) {
        return dict(Runner.asMap(m.get("$dict")), type);
      }
      if (v instanceof String s) {
        if (type.equals("char") && s.length() == 1) {
          return "'" + escapeChar(s.charAt(0)) + "'";
        }
        return quote(s);
      }
      if (v instanceof Boolean b) return b.toString();
      if (v instanceof Long l) {
        if (type.equals("long")) return l + "L";
        if (type.equals("float")) return l + "f";
        return l.toString();
      }
      if (v instanceof Double d) {
        return type.equals("float") ? d + "f" : d.toString();
      }
      return "null";
    }

    static String list(List<Object> elements, String type) {
      StringBuilder rendered = new StringBuilder();
      if (type.endsWith("[]")) {
        String elementType = type.substring(0, type.length() - 2);
        rendered.append("new ").append(type).append("{");
        for (int i = 0; i < elements.size(); i++) {
          if (i > 0) rendered.append(", ");
          rendered.append(value(elements.get(i), elementType));
        }
        return rendered.append("}").toString();
      }
      String elementType = genericArg(type, 0);
      rendered.append("new java.util.ArrayList<>(java.util.List.of(");
      for (int i = 0; i < elements.size(); i++) {
        if (i > 0) rendered.append(", ");
        rendered.append(value(elements.get(i), elementType));
      }
      return rendered.append("))").toString();
    }

    // LinkedHashMap keeps insertion order; it matters for lessons that loop
    // over keys/values, and it subclasses HashMap so the declaration still
    // typechecks. Double-brace init is the only expression-position way to
    // build an ordered map without imports.
    static String dict(Map<String, Object> pairs, String type) {
      String keyType = genericArg(type, 0);
      String valueType = genericArg(type, 1);
      StringBuilder rendered = new StringBuilder("new java.util.LinkedHashMap<>() {{ ");
      for (Map.Entry<String, Object> e : pairs.entrySet()) {
        Object key =
            (keyType.equals("Integer") || keyType.equals("Long")) ? Long.valueOf(e.getKey()) : e.getKey();
        rendered
            .append("put(")
            .append(value(key, keyType))
            .append(", ")
            .append(value(e.getValue(), valueType))
            .append("); ");
      }
      return rendered.append("}}").toString();
    }

    static String genericArg(String type, int index) {
      int open = type.indexOf('<');
      int close = type.lastIndexOf('>');
      if (open < 0 || close <= open) return "";
      String[] args = type.substring(open + 1, close).split(",");
      return index < args.length ? args[index].trim() : "";
    }

    static String quote(String s) {
      StringBuilder out = new StringBuilder("\"");
      for (int i = 0; i < s.length(); i++) out.append(escapeChar(s.charAt(i)));
      return out.append("\"").toString();
    }

    static String escapeChar(char c) {
      switch (c) {
        case '"':
          return "\\\"";
        case '\'':
          return "\\'";
        case '\\':
          return "\\\\";
        case '\n':
          return "\\n";
        case '\r':
          return "\\r";
        case '\t':
          return "\\t";
        default:
          return c < 0x20 ? String.format("\\u%04x", (int) c) : String.valueOf(c);
      }
    }
  }

  // ------------------------------------------------------------ compilation

  record Compiled(Path classDir, String mainClass, String error) {}

  // Launched in place of the program's own main class, it times only the
  // program's code: the main thread's CPU time from just before the class
  // loads (static initializers count) until main returns, throws or calls
  // System.exit, so JVM startup, the JIT and GC threads are left out. CPU
  // time, not wall time: the container's CPU cap pauses a process for tens of
  // ms at random, and those pauses aren't the code's. An uncaught exception is
  // rethrown with the timer's and reflection's frames cut off, so the student
  // sees the same "Exception in thread "main"" trace as from a plain
  // `java Main`. The time goes to the file named by the second argument,
  // never to stdout.
  static final String TIMER_CLASS = "CyberstarsJudgeTimer";
  static final String TIMER_SOURCE =
      """
      import java.lang.management.ManagementFactory;
      import java.lang.management.ThreadMXBean;
      import java.lang.reflect.InvocationTargetException;
      import java.lang.reflect.Method;
      import java.nio.file.Files;
      import java.nio.file.Path;
      import java.util.Arrays;

      public class CyberstarsJudgeTimer {
        static final ThreadMXBean THREADS = ManagementFactory.getThreadMXBean();
        static Path out;
        static long mainId;
        static long started;
        static volatile boolean written;

        // Main thread CPU time since `started`; the main thread is still alive
        // here, whether main returned, threw, or is blocked in System.exit.
        static synchronized void report() {
          if (written) return;
          written = true;
          long cpu = THREADS.getThreadCpuTime(mainId);
          if (cpu < 0) return;
          try {
            Files.writeString(out, Double.toString((cpu - started) / 1e6));
          } catch (Exception ignored) {
            // no time for this run
          }
        }

        public static void main(String[] args) throws Throwable {
          out = Path.of(args[1]);
          mainId = Thread.currentThread().getId();
          Runtime.getRuntime().addShutdownHook(new Thread(CyberstarsJudgeTimer::report));
          started = THREADS.getCurrentThreadCpuTime();
          Method main;
          try {
            main = Class.forName(args[0]).getMethod("main", String[].class);
          } catch (NoSuchMethodException e) {
            System.err.println("Error: Main method not found in class " + args[0]);
            System.exit(1);
            return;
          } catch (Throwable t) {
            report();
            throw trimmed(t);
          }
          try {
            main.invoke(null, (Object) new String[0]);
          } catch (InvocationTargetException e) {
            report();
            throw trimmed(e.getCause());
          }
          report();
        }

        static Throwable trimmed(Throwable t) {
          t.setStackTrace(Arrays.stream(t.getStackTrace())
              .filter(f -> !f.getClassName().startsWith("jdk.internal.reflect.")
                  && !f.getClassName().startsWith("java.lang.reflect.")
                  && !f.getClassName().startsWith("java.lang.invoke.")
                  && !f.getClassName().equals("CyberstarsJudgeTimer"))
              .toArray(StackTraceElement[]::new));
          return t;
        }
      }
      """;

  /** Compiles sources into per-source /tmp dirs, memoized so inject-free cases reuse classes. */
  static class CompiledCache {
    final Map<String, Compiled> bySource = new LinkedHashMap<>();
    int next;
    Compiled timer;

    /**
     * The timer (see TIMER_SOURCE), compiled once for as long as the runner's
     * own classes last: its classes sit next to them, with its source beside
     * them, written last, so a deploy that changes it compiles it again. In a
     * student's sandbox that is once a run, about a second on the first case,
     * since its /tmp is emptied after every run; the judge's own keeps them.
     */
    Compiled timer() {
      if (timer != null) return timer;
      Path dir;
      try {
        dir = Path.of(Runner.class.getProtectionDomain().getCodeSource().getLocation().toURI())
            .resolve("timer");
      } catch (Exception e) {
        return timer = compile(new Injected(TIMER_SOURCE, TIMER_CLASS));
      }
      Path source = dir.resolve(TIMER_CLASS + ".java");
      try {
        if (TIMER_SOURCE.equals(Files.readString(source, StandardCharsets.UTF_8))) {
          return timer = new Compiled(dir, TIMER_CLASS, null);
        }
      } catch (IOException notYet) {
        // compiled below
      }
      timer = compileInto(dir, new Injected(TIMER_SOURCE, TIMER_CLASS));
      if (timer.error() == null) {
        try {
          Files.writeString(source, TIMER_SOURCE, StandardCharsets.UTF_8);
        } catch (IOException ignored) {
          // compiled again next run
        }
      }
      return timer;
    }

    Compiled compile(Parsed parsed) {
      return compile(new Injected(parsed.source, parsed.mainClass));
    }

    Compiled compile(Injected program) {
      Compiled cached = bySource.get(program.source());
      if (cached != null) return cached;
      Compiled compiled = compileInto(WORK_ROOT.resolve("c" + next++), program);
      bySource.put(program.source(), compiled);
      return compiled;
    }

    Compiled compileInto(Path dir, Injected program) {
      try {
        Files.createDirectories(dir);
      } catch (IOException e) {
        return new Compiled(dir, program.mainClass(), "internal: " + e.getMessage());
      }
      DiagnosticCollector<JavaFileObject> diags = new DiagnosticCollector<>();
      StandardJavaFileManager fm =
          COMPILER.getStandardFileManager(diags, null, StandardCharsets.UTF_8);
      boolean ok =
          COMPILER
              .getTask(
                  new StringWriter(),
                  fm,
                  diags,
                  List.of("-d", dir.toString()),
                  null,
                  List.of(new StringSource(program.mainClass(), program.source())))
              .call();
      if (!ok) {
        for (Diagnostic<? extends JavaFileObject> d : diags.getDiagnostics()) {
          if (d.getKind() == Diagnostic.Kind.ERROR) {
            return new Compiled(
                dir,
                program.mainClass(),
                "line " + d.getLineNumber() + ": " + d.getMessage(Locale.ENGLISH));
          }
        }
        return new Compiled(dir, program.mainClass(), "compilation failed");
      }
      return new Compiled(dir, program.mainClass(), null);
    }
  }

  // -------------------------------------------------------------- execution

  static class Gobbler extends Thread {
    final InputStream in;
    final ByteArrayOutputStream buffer = new ByteArrayOutputStream();

    Gobbler(InputStream in) {
      this.in = in;
      setDaemon(true);
    }

    @Override
    public void run() {
      byte[] chunk = new byte[8192];
      try {
        int n;
        while ((n = in.read(chunk)) != -1) {
          int room = OUTPUT_CAP - buffer.size();
          if (room > 0) buffer.write(chunk, 0, Math.min(n, room));
          // past the cap: keep draining so the child never blocks on a full pipe
        }
      } catch (IOException ignored) {
        // stream closed by process death; whatever was read still counts
      }
    }

    String text() {
      return buffer.toString(StandardCharsets.UTF_8);
    }
  }

  static Map<String, Object> runProgram(CompiledCache cache, Compiled program, String stdin) {
    Map<String, Object> out = new LinkedHashMap<>();
    Compiled timer = cache.timer();
    Path timeFile = WORK_ROOT.resolve("time");
    try {
      Files.deleteIfExists(timeFile);
      Process proc =
          new ProcessBuilder(
                  "java",
                  "-XX:+UseSerialGC",
                  "-XX:TieredStopAtLevel=1",
                  "-Xmx48m",
                  "-cp",
                  program.classDir() + java.io.File.pathSeparator + timer.classDir(),
                  TIMER_CLASS,
                  program.mainClass(),
                  timeFile.toString())
              .start();
      Gobbler stdout = new Gobbler(proc.getInputStream());
      Gobbler stderr = new Gobbler(proc.getErrorStream());
      stdout.start();
      stderr.start();
      // Fed on its own thread: a load test's input is larger than the pipe
      // buffer, so writing it here would block on a slow reader before the
      // time limit below even starts counting.
      Thread feeder =
          new Thread(
              () -> {
                try (OutputStream stdinPipe = proc.getOutputStream()) {
                  stdinPipe.write(stdin.getBytes(StandardCharsets.UTF_8));
                } catch (IOException ignored) {
                  // the program exited without reading all its stdin, that's fine
                }
              });
      feeder.setDaemon(true);
      feeder.start();
      boolean finished = proc.waitFor(CASE_TIMEOUT_SEC, TimeUnit.SECONDS);
      if (!finished) {
        proc.descendants().forEach(ProcessHandle::destroyForcibly);
        proc.destroyForcibly();
        proc.waitFor(2, TimeUnit.SECONDS);
      }
      stdout.join(1000);
      stderr.join(1000);
      out.put("stdout", stdout.text());
      out.put("stderr", stderr.text());
      out.put("exit", finished ? (long) proc.exitValue() : -1L);
      out.put("timedOut", !finished);
      Double ms = finished ? codeMs(timeFile) : null;
      if (ms != null) out.put("ms", ms);
    } catch (IOException | InterruptedException e) {
      out.put("stdout", "");
      out.put("stderr", "internal: " + e.getMessage());
      out.put("exit", -1L);
      out.put("timedOut", false);
    }
    return out;
  }

  /** What the timer wrote, or null when the program ended without its shutdown hook. */
  static Double codeMs(Path timeFile) {
    try {
      return Double.parseDouble(Files.readString(timeFile, StandardCharsets.UTF_8).trim());
    } catch (IOException | NumberFormatException e) {
      return null;
    }
  }

  // ------------------------------------------------------------------- JSON

  /** Minimal JSON parse/emit; the runtime image ships no JSON library. */
  static class Json {
    final String text;
    int pos;

    Json(String text) {
      this.text = text;
    }

    static Object parse(String text) {
      Json p = new Json(text);
      p.skipWhitespace();
      Object value = p.readValue();
      p.skipWhitespace();
      return value;
    }

    Object readValue() {
      char c = text.charAt(pos);
      switch (c) {
        case '{':
          return readObject();
        case '[':
          return readArray();
        case '"':
          return readString();
        case 't':
          expect("true");
          return Boolean.TRUE;
        case 'f':
          expect("false");
          return Boolean.FALSE;
        case 'n':
          expect("null");
          return null;
        default:
          return readNumber();
      }
    }

    Map<String, Object> readObject() {
      Map<String, Object> map = new LinkedHashMap<>();
      pos++; // {
      skipWhitespace();
      if (text.charAt(pos) == '}') {
        pos++;
        return map;
      }
      while (true) {
        skipWhitespace();
        String key = readString();
        skipWhitespace();
        pos++; // :
        skipWhitespace();
        map.put(key, readValue());
        skipWhitespace();
        char c = text.charAt(pos++);
        if (c == '}') return map;
        // else ',', continue
      }
    }

    List<Object> readArray() {
      List<Object> list = new ArrayList<>();
      pos++; // [
      skipWhitespace();
      if (text.charAt(pos) == ']') {
        pos++;
        return list;
      }
      while (true) {
        skipWhitespace();
        list.add(readValue());
        skipWhitespace();
        char c = text.charAt(pos++);
        if (c == ']') return list;
        // else ',', continue
      }
    }

    String readString() {
      StringBuilder out = new StringBuilder();
      pos++; // opening quote
      while (true) {
        char c = text.charAt(pos++);
        if (c == '"') return out.toString();
        if (c != '\\') {
          out.append(c);
          continue;
        }
        char esc = text.charAt(pos++);
        switch (esc) {
          case 'n' -> out.append('\n');
          case 't' -> out.append('\t');
          case 'r' -> out.append('\r');
          case 'b' -> out.append('\b');
          case 'f' -> out.append('\f');
          case 'u' -> {
            out.append((char) Integer.parseInt(text.substring(pos, pos + 4), 16));
            pos += 4;
          }
          default -> out.append(esc); // \" \\ \/
        }
      }
    }

    Object readNumber() {
      int start = pos;
      while (pos < text.length() && "+-0123456789.eE".indexOf(text.charAt(pos)) >= 0) pos++;
      String raw = text.substring(start, pos);
      if (raw.contains(".") || raw.contains("e") || raw.contains("E")) {
        return Double.parseDouble(raw);
      }
      return Long.parseLong(raw);
    }

    void expect(String literal) {
      pos += literal.length();
    }

    void skipWhitespace() {
      while (pos < text.length() && Character.isWhitespace(text.charAt(pos))) pos++;
    }

    static String write(Object value) {
      StringBuilder out = new StringBuilder();
      writeValue(value, out);
      return out.toString();
    }

    static void writeValue(Object value, StringBuilder out) {
      if (value == null) {
        out.append("null");
      } else if (value instanceof String s) {
        writeString(s, out);
      } else if (value instanceof Boolean || value instanceof Long || value instanceof Integer) {
        out.append(value);
      } else if (value instanceof Double d) {
        out.append(d.doubleValue());
      } else if (value instanceof Map<?, ?> map) {
        out.append('{');
        boolean first = true;
        for (Map.Entry<?, ?> e : map.entrySet()) {
          if (!first) out.append(',');
          first = false;
          writeString(String.valueOf(e.getKey()), out);
          out.append(':');
          writeValue(e.getValue(), out);
        }
        out.append('}');
      } else if (value instanceof List<?> list) {
        out.append('[');
        for (int i = 0; i < list.size(); i++) {
          if (i > 0) out.append(',');
          writeValue(list.get(i), out);
        }
        out.append(']');
      } else {
        writeString(String.valueOf(value), out);
      }
    }

    static void writeString(String s, StringBuilder out) {
      out.append('"');
      for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        switch (c) {
          case '"' -> out.append("\\\"");
          case '\\' -> out.append("\\\\");
          case '\n' -> out.append("\\n");
          case '\r' -> out.append("\\r");
          case '\t' -> out.append("\\t");
          default -> {
            if (c < 0x20) out.append(String.format("\\u%04x", (int) c));
            else out.append(c);
          }
        }
      }
      out.append('"');
    }
  }
}
