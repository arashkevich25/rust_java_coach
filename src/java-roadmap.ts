import type { Exercise } from './curriculum'

export const javaRoadmapUrl = 'https://roadmap.sh/java'

export const javaRoadmapExercises: Exercise[] = [
  {
    id: 'java-find-index', language: 'Java', level: 'Beginner',
    title: 'Find the first matching position', category: 'Arrays & control flow',
    roadmapTopics: ['Arrays', 'Loops', 'Conditionals', 'Optionals'],
    description: 'Scan an array and represent a missing position without a magic number.',
    apis: ['array.length', 'OptionalInt.of()', 'OptionalInt.empty()'], minutes: 10,
    prompt: 'Return the first index containing target as an OptionalInt. Return empty when target is absent, including for an empty array. Use a linear scan; do not sort or modify values. All array arguments in this track are non-null unless explicitly stated otherwise.',
    example: '[4, 7, 4], target = 4 -> OptionalInt[0]\n[], target = 1 -> OptionalInt.empty',
    starter: `import java.util.OptionalInt;

class Solution {
    static OptionalInt firstPosition(int[] values, int target) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.OptionalInt;

class Solution {
    static OptionalInt firstPosition(int[] values, int target) {
        for (int index = 0; index < values.length; index++) {
            if (values[index] == target) return OptionalInt.of(index);
        }
        return OptionalInt.empty();
    }
}`,
    explanation: 'An early return keeps the first matching index. OptionalInt stores a primitive result without boxing; callers must handle an empty result before getAsInt(). O(n) time and O(1) extra space.',
    question: 'What happens if getAsInt() is called on OptionalInt.empty()?',
    options: ['It returns -1', 'It throws NoSuchElementException', 'It returns null'],
    answer: 1, hint: 'An absent optional is not an implicit sentinel value.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/OptionalInt.html',
  },
  {
    id: 'java-prefix-sums', language: 'Java', level: 'Beginner',
    title: 'Build running totals with wide arithmetic', category: 'Arrays & numeric types',
    roadmapTopics: ['Data Types', 'Type Casting', 'Arrays', 'Math Operations'],
    description: 'Accumulate prefix sums in long values instead of overflowing int arithmetic.',
    apis: ['long[]', 'array.length', 'widening conversion'], minutes: 15,
    prompt: 'Return one long prefix sum per int input element. Accumulate in a long variable, without modifying values. Two Integer.MAX_VALUE elements must not overflow int before widening. Empty input returns an empty long array. Use one pass.',
    example: '[3, -1, 4] -> [3, 2, 6]\n[2147483647, 1] -> [2147483647, 2147483648]',
    starter: `class Solution {
    static long[] prefixSums(int[] values) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `class Solution {
    static long[] prefixSums(int[] values) {
        long[] result = new long[values.length];
        long total = 0;
        for (int index = 0; index < values.length; index++) {
            total += values[index];
            result[index] = total;
        }
        return result;
    }
}`,
    explanation: 'Adding int to a long accumulator widens before addition. Casting an already-overflowed int sum would be too late. O(n) time, O(n) output, and O(1) auxiliary space.',
    question: 'Which expression safely adds two arbitrary int values a and b as a long?',
    options: ['(long) (a + b)', 'Long.valueOf(a + b)', '(long) a + b'],
    answer: 2, hint: 'One operand must be long before the addition takes place.',
    docs: 'https://docs.oracle.com/javase/specs/jls/se17/html/jls-5.html#jls-5.1.2',
  },
  {
    id: 'java-palindrome', language: 'Java', level: 'Beginner',
    title: 'Check a Unicode palindrome with two pointers', category: 'Strings & two pointers',
    roadmapTopics: ['Strings and Methods', 'Arrays', 'Conditionals'],
    description: 'Compare Unicode code points rather than individual UTF-16 code units.',
    apis: ['String.codePoints()', 'IntStream.toArray()', 'array.length'], minutes: 20,
    prompt: 'Return whether text is a palindrome by Unicode code points, not UTF-16 char units or grapheme clusters. Assume a non-null, well-formed Unicode string. Case, punctuation, and spaces are significant; empty text is a palindrome. Materialize codePoints().toArray(), then implement the two-pointer comparison yourself.',
    example: '"été" -> true\n"🦀a🦀" -> true\n"java" -> false',
    starter: `class Solution {
    static boolean palindrome(String text) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `class Solution {
    static boolean palindrome(String text) {
        int[] points = text.codePoints().toArray();
        int left = 0;
        int right = points.length - 1;
        while (left < right) {
            if (points[left++] != points[right--]) return false;
        }
        return true;
    }
}`,
    explanation: 'A supplementary character occupies two char values but one code point. Two pointers compare symmetric code points and stop at the middle. O(b) time and O(n) space for b UTF-16 units and n code points.',
    question: 'What is "🦀".codePoints().count()?',
    options: ['1', '2', '4'],
    answer: 0, hint: 'A surrogate pair represents one supplementary code point.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html#codePoints()',
  },
  {
    id: 'java-move-zeroes', language: 'Java', level: 'Beginner',
    title: 'Compact nonzero values in place', category: 'Arrays & two pointers',
    roadmapTopics: ['Arrays', 'Loops', 'Pass by Value / Pass by Reference'],
    description: 'Use read/write positions to move zeroes without allocating another array.',
    apis: ['int[]', 'array.length', 'indexed assignment'], minutes: 20,
    prompt: 'Move all zeroes to the end of values, keeping the relative order of nonzero values. Modify the caller-visible array in O(n) time with O(1) extra space. Use read/write pointers, not sorting or another array. Empty input is unchanged.',
    example: '[0, 3, 0, 1, 2] -> [3, 1, 2, 0, 0]',
    starter: `class Solution {
    static void moveZeroes(int[] values) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `class Solution {
    static void moveZeroes(int[] values) {
        int write = 0;
        for (int read = 0; read < values.length; read++) {
            if (values[read] != 0) {
                int saved = values[write];
                values[write++] = values[read];
                values[read] = saved;
            }
        }
    }
}`,
    explanation: 'Swapping each retained value into the write position preserves nonzero order and moves displaced zeroes right. Java passes the array reference by value; element assignments still mutate the same array.',
    question: 'Does assigning values = new int[0] inside this method replace the caller variable?',
    options: ['Yes, Java passes the variable by reference', 'No, only the local copy of the reference changes', 'Yes, but only for primitive arrays'],
    answer: 1, hint: 'Mutating an object and reassigning a local parameter are different.',
    docs: 'https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.12.4.5',
  },
  {
    id: 'java-postfix', language: 'Java', level: 'Medium',
    title: 'Evaluate a typed postfix expression', category: 'Enums & stack evaluation',
    roadmapTopics: ['Enums', 'Record', 'Stack', 'Exception Handling'],
    description: 'Represent tokens explicitly and validate an operand stack.',
    apis: ['enum', 'record', 'ArrayDeque.pop()'], minutes: 30,
    prompt: 'Implement evaluate(List<Token>) for postfix expressions using the provided Kind enum and Token record. NUMBER pushes its int value; ADD and SUBTRACT consume two operands, with subtraction defined as left minus right. Operator token values are ignored. Reject missing operands or a final stack size other than one with IllegalArgumentException. Tokens and kinds are non-null; arithmetic results fit int.',
    example: 'NUMBER(8), NUMBER(3), SUBTRACT -> 5\nNUMBER(1), ADD -> IllegalArgumentException',
    starter: `import java.util.*;

class Solution {
    enum Kind { NUMBER, ADD, SUBTRACT }
    record Token(Kind kind, int value) {}

    static int evaluate(List<Token> tokens) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.*;

class Solution {
    enum Kind { NUMBER, ADD, SUBTRACT }
    record Token(Kind kind, int value) {}

    static int evaluate(List<Token> tokens) {
        Deque<Integer> stack = new ArrayDeque<>();
        for (Token token : tokens) {
            switch (token.kind()) {
                case NUMBER -> stack.push(token.value());
                case ADD, SUBTRACT -> {
                    if (stack.size() < 2) throw new IllegalArgumentException("missing operand");
                    int right = stack.pop();
                    int left = stack.pop();
                    stack.push(token.kind() == Kind.ADD ? left + right : left - right);
                }
            }
        }
        if (stack.size() != 1) throw new IllegalArgumentException("invalid expression");
        return stack.pop();
    }
}`,
    explanation: 'Enums restrict valid token kinds; records provide immutable token fields and accessors. The right operand is popped first. O(n) time and O(n) stack space.',
    question: 'When subtracting in postfix evaluation, which operand is popped first?',
    options: ['The left operand', 'Either one; subtraction is commutative', 'The right operand'],
    answer: 2, hint: 'Trace 8 3 SUBTRACT.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ArrayDeque.html#pop()',
  },
  {
    id: 'java-checked-sum', language: 'Java', level: 'Medium',
    title: 'Parse and sum with explicit failure', category: 'Exceptions & checked arithmetic',
    roadmapTopics: ['Exception Handling', 'Strings and Methods', 'Math Operations', 'Optionals'],
    description: 'Parse long values and reject both malformed input and arithmetic overflow.',
    apis: ['Long.parseLong()', 'Math.addExact()', 'OptionalLong'], minutes: 25,
    prompt: 'Parse each non-null token exactly as Long.parseLong(token), and return the sum as OptionalLong. Return empty for a malformed/out-of-range token or an overflowing intermediate sum. Do not trim whitespace. Empty input returns OptionalLong.of(0). Catch only the expected NumberFormatException and ArithmeticException; other failures must not be hidden.',
    example: '["4", "-2", "7"] -> OptionalLong[9]\n["1", "oops"] -> OptionalLong.empty',
    starter: `import java.util.*;

class Solution {
    static OptionalLong checkedSum(List<String> tokens) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.*;

class Solution {
    static OptionalLong checkedSum(List<String> tokens) {
        long total = 0;
        try {
            for (String token : tokens) {
                total = Math.addExact(total, Long.parseLong(token));
            }
        } catch (NumberFormatException | ArithmeticException invalid) {
            return OptionalLong.empty();
        }
        return OptionalLong.of(total);
    }
}`,
    explanation: 'parseLong rejects malformed or out-of-range values. addExact throws on overflow instead of wrapping. OptionalLong.empty is the specified, caller-visible failure result, not a successful zero. O(total token characters) time and O(1) auxiliary space.',
    question: 'What does Math.addExact(Long.MAX_VALUE, 1) do?',
    options: ['Returns Long.MIN_VALUE', 'Throws ArithmeticException', 'Clamps to Long.MAX_VALUE'],
    answer: 1, hint: 'The exact variant checks arithmetic overflow.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html#addExact(long,long)',
  },
  {
    id: 'java-generic-dedup', language: 'Java', level: 'Medium',
    title: 'Sort and deduplicate through a generic bound', category: 'Generics & ordered sets',
    roadmapTopics: ['Generic Collections', 'Interfaces', 'Set'],
    description: 'Write one ordered-deduplication method that works for different comparable types.',
    apis: ['Comparable<? super T>', 'TreeSet', 'ArrayList'], minutes: 25,
    prompt: 'Implement <T extends Comparable<? super T>> List<T> sortedUnique(List<T> values). Return ascending unique values without changing the input, including immutable lists. Values are non-null and have a consistent natural ordering; uniqueness is determined by compareTo returning zero. Use TreeSet and return an independent list.',
    example: '[3, 1, 3, 2] -> [1, 2, 3]\n["pear", "apple", "pear"] -> ["apple", "pear"]',
    starter: `import java.util.*;

class Solution {
    static <T extends Comparable<? super T>> List<T> sortedUnique(List<T> values) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.*;

class Solution {
    static <T extends Comparable<? super T>> List<T> sortedUnique(List<T> values) {
        return new ArrayList<>(new TreeSet<>(values));
    }
}`,
    explanation: 'TreeSet maintains natural order and comparator-based uniqueness. The super bound also admits types inheriting Comparable from a superclass. O(n log(n + 1)) time and O(u) space for u distinct values.',
    question: 'What determines duplicate entries in a TreeSet with natural ordering?',
    options: ['Only object identity', 'Only hashCode()', 'compareTo returning zero'],
    answer: 2, hint: 'An ordered tree uses comparisons rather than hash buckets.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/TreeSet.html',
  },
  {
    id: 'java-longest-word', language: 'Java', level: 'Medium',
    title: 'Select a longest word through a stream', category: 'Streams & functional reduction',
    roadmapTopics: ['Stream API', 'Functional Interfaces', 'Lambda Expressions', 'Optionals', 'Record'],
    description: 'Compose a stream pipeline that retains the first longest Unicode word.',
    apis: ['Stream.map()', 'Stream.reduce()', 'Optional.map()'], minutes: 30,
    prompt: 'Return the first longest word by Unicode code-point count as Optional<String>; empty input returns Optional.empty(). Words are non-null well-formed Unicode strings. Use a sequential stream, map each word to the provided Word record with a cached length, reduce with first-on-tie selection, and map back to text. Do not sort or mutate the input.',
    example: '["rust", "java", "go"] -> Optional["rust"]\n["🦀", "ab"] -> Optional["ab"]',
    starter: `import java.util.*;

class Solution {
    record Word(String text, int length) {}

    static Optional<String> longestWord(List<String> words) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.*;

class Solution {
    record Word(String text, int length) {}

    static Optional<String> longestWord(List<String> words) {
        return words.stream()
            .map(word -> new Word(word, word.codePointCount(0, word.length())))
            .reduce((first, next) -> first.length() >= next.length() ? first : next)
            .map(Word::text);
    }
}`,
    explanation: 'Caching each length avoids repeatedly scanning a long current winner. The reduction keeps the earlier word on ties and naturally returns an empty Optional. O(b + n) time for b total UTF-16 units and n words, with O(1) retained auxiliary state.',
    question: 'What does reduce(BinaryOperator) return for an empty stream?',
    options: ['Optional.empty()', 'null', 'The first element of the source'],
    answer: 0, hint: 'This overload has no identity element.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Stream.html#reduce(java.util.function.BinaryOperator)',
  },
  {
    id: 'java-ordered-range', language: 'Java', level: 'Senior',
    title: 'Query distinct values in an ordered range', category: 'Navigable sets & ranges',
    roadmapTopics: ['Set', 'Generic Collections', 'Interfaces'],
    description: 'Use inclusive navigable-set boundaries instead of rescanning a sorted result.',
    apis: ['TreeSet', 'NavigableSet.subSet()', 'ArrayList'], minutes: 25,
    prompt: 'Return ascending distinct values in the inclusive range [lower, upper]. Build a TreeSet, then use subSet(lower, true, upper, true). A reversed range returns an empty list. Preserve the input and return an independent list, not a view. Handle extreme int boundaries without upper + 1.',
    example: '[5, 1, 3, 3, 7], lower = 3, upper = 5 -> [3, 5]',
    starter: `import java.util.*;

class Solution {
    static List<Integer> rangeDistinct(int[] values, int lower, int upper) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.*;

class Solution {
    static List<Integer> rangeDistinct(int[] values, int lower, int upper) {
        if (lower > upper) return List.of();
        NavigableSet<Integer> set = new TreeSet<>();
        for (int value : values) set.add(value);
        return new ArrayList<>(set.subSet(lower, true, upper, true));
    }
}`,
    explanation: 'NavigableSet offers inclusive/exclusive endpoints directly. subSet is a backed view; copying decouples the result. Building the tree costs O(n log(n + 1)); locating and copying k results costs O(log(n + 1) + k), with O(n) total storage.',
    question: 'Is the set returned by TreeSet.subSet independent of the original set?',
    options: ['Yes, it is always a deep copy', 'No, it is a backed range view', 'Only when both endpoints are inclusive'],
    answer: 1, hint: 'Views and copies have different mutation semantics.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/NavigableSet.html#subSet(E,boolean,E,boolean)',
  },
  {
    id: 'java-window-class', language: 'Java', level: 'Senior',
    title: 'Encapsulate an incremental rolling sum', category: 'Encapsulation & sliding windows',
    roadmapTopics: ['Classes and Objects', 'Encapsulation', 'Queue', 'Attributes and Methods'],
    description: 'Hide queue state inside a nested class and maintain a sum incrementally.',
    apis: ['ArrayDeque.offerLast()', 'pollFirst()', 'private final'], minutes: 30,
    prompt: 'Implement a nested Window with a positive capacity and an add(int) method returning the sum of its latest capacity values as long. rollingSums must return one sum per input value, including partial initial windows. Reject width <= 0 with IllegalArgumentException even for empty input. Use a deque and running total; do not rescan the window on every insertion.',
    example: '[2, 4, 1, 3], width = 2 -> [2, 6, 5, 4]',
    starter: `import java.util.*;

class Solution {
    static final class Window {
        Window(int capacity) {
            throw new UnsupportedOperationException("TODO");
        }
        long add(int value) {
            throw new UnsupportedOperationException("TODO");
        }
    }
    static long[] rollingSums(int[] values, int width) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.*;

class Solution {
    static final class Window {
        private final int capacity;
        private final Deque<Integer> queue = new ArrayDeque<>();
        private long total;

        Window(int capacity) {
            if (capacity <= 0) throw new IllegalArgumentException("capacity must be positive");
            this.capacity = capacity;
        }
        long add(int value) {
            queue.offerLast(value);
            total += value;
            if (queue.size() > capacity) total -= queue.pollFirst();
            return total;
        }
    }
    static long[] rollingSums(int[] values, int width) {
        Window window = new Window(width);
        long[] result = new long[values.length];
        for (int index = 0; index < values.length; index++) result[index] = window.add(values[index]);
        return result;
    }
}`,
    explanation: 'Private fields protect the queue/sum invariant. Each element enters and leaves the deque at most once: O(n) total time, O(min(n, width)) queue space plus O(n) output.',
    question: 'Why is a long running total needed for int elements?',
    options: ['ArrayDeque requires long values', 'The sum of valid int values can exceed the int range', 'long addition sorts the queue'],
    answer: 1, hint: 'Try a window containing two Integer.MAX_VALUE entries.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ArrayDeque.html',
  },
  {
    id: 'java-tree-dfs', language: 'Java', level: 'Senior',
    title: 'Traverse immutable nodes with a stack', category: 'Records & depth-first search',
    roadmapTopics: ['Record', 'Stack', 'Classes and Objects'],
    description: 'Aggregate an immutable binary tree without consuming the call stack.',
    apis: ['record', 'ArrayDeque.push()', 'pop()'], minutes: 30,
    prompt: 'Return the long sum of every position in an acyclic binary tree built from the supplied Node record. A null root returns zero; null child links are allowed. Use iterative DFS with ArrayDeque, not recursion. Shared subtrees count once per incoming tree position, not once per object identity. Assume the total fits long.',
    example: 'Node(2, Node(3, null, null), Node(5, null, null)) -> 10\nnull -> 0',
    starter: `import java.util.*;

class Solution {
    record Node(int value, Node left, Node right) {}

    static long treeSum(Node root) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.*;

class Solution {
    record Node(int value, Node left, Node right) {}

    static long treeSum(Node root) {
        if (root == null) return 0;
        Deque<Node> stack = new ArrayDeque<>();
        stack.push(root);
        long total = 0;
        while (!stack.isEmpty()) {
            Node node = stack.pop();
            total += node.value();
            if (node.right() != null) stack.push(node.right());
            if (node.left() != null) stack.push(node.left());
        }
        return total;
    }
}`,
    explanation: 'Record accessors expose immutable links. ArrayDeque forbids null elements, so child links are checked before pushing. O(p) time for p visited positions, O(h) stack space for height h, without recursive calls.',
    question: 'Why check child links before pushing them into ArrayDeque?',
    options: ['Records cannot be stored in collections', 'ArrayDeque does not allow null elements', 'push() sorts the stack'],
    answer: 1, hint: 'A null child is different from a valid node with value zero.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ArrayDeque.html#push(E)',
  },
  {
    id: 'java-prefix-iterator', language: 'Java', level: 'Senior',
    title: 'Expose prefix sums as a lazy iterator', category: 'Interfaces & iterator state',
    roadmapTopics: ['Iterator', 'Interfaces', 'Method Overloading / Overriding'],
    description: 'Implement a primitive iterator that computes the next prefix only when requested.',
    apis: ['PrimitiveIterator.OfLong', 'hasNext()', 'nextLong()'], minutes: 35,
    prompt: 'Return a lazy PrimitiveIterator.OfLong over the long prefix sums of values. Maintain an index and long total, without creating an output array or copying the input. hasNext() must not consume values; nextLong() must throw NoSuchElementException after exhaustion. The caller will not mutate values while iterating. Each prefixes() call must have independent state.',
    example: '[3, -1, 4] -> nextLong(): 3, 2, 6, then NoSuchElementException',
    starter: `import java.util.*;

class Solution {
    static PrimitiveIterator.OfLong prefixes(int[] values) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.*;

class Solution {
    static PrimitiveIterator.OfLong prefixes(int[] values) {
        return new PrimitiveIterator.OfLong() {
            private int index;
            private long total;

            @Override
            public boolean hasNext() {
                return index < values.length;
            }
            @Override
            public long nextLong() {
                if (!hasNext()) throw new NoSuchElementException();
                total += values[index++];
                return total;
            }
        };
    }
}`,
    explanation: 'An anonymous class implements the primitive iterator contract with independent state per instance. Construction is O(1), each nextLong() is O(1), full traversal is O(n), and auxiliary storage is O(1).',
    question: 'What should repeated hasNext() calls do before nextLong()?',
    options: ['Advance once each time', 'Reset the running sum', 'Report availability without advancing'],
    answer: 2, hint: 'Availability checks must not consume elements.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/PrimitiveIterator.OfLong.html',
  },
  {
    id: 'java-parallel-sum', language: 'Java', level: 'Expert',
    title: 'Reduce disjoint chunks with futures', category: 'Concurrency & parallel reduction',
    roadmapTopics: ['Concurrency', 'Threads', 'Lambda Expressions', 'Exception Handling'],
    description: 'Split a sum into two tasks, await their results, and release owned workers.',
    apis: ['Executors.newFixedThreadPool()', 'Future.get()', 'shutdownNow()'], minutes: 35,
    prompt: 'Return the long sum of values using two disjoint index ranges submitted to an owned two-thread ExecutorService. Await both Future<Long> results and add them. Preserve the input. Propagate InterruptedException and ExecutionException; always shut down the executor in finally. Use Java 17 APIs, not virtual threads or the common pool. Empty input returns zero.',
    example: '[3, -2, 7, 1] -> 9\n[] -> 0',
    starter: `import java.util.concurrent.*;

class Solution {
    static long parallelSum(int[] values) throws InterruptedException, ExecutionException {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.concurrent.*;

class Solution {
    private static long sum(int[] values, int start, int end) {
        long total = 0;
        for (int index = start; index < end; index++) total += values[index];
        return total;
    }
    static long parallelSum(int[] values) throws InterruptedException, ExecutionException {
        ExecutorService workers = Executors.newFixedThreadPool(2);
        try {
            int middle = values.length / 2;
            Future<Long> left = workers.submit(() -> sum(values, 0, middle));
            Future<Long> right = workers.submit(() -> sum(values, middle, values.length));
            return left.get() + right.get();
        } finally {
            workers.shutdownNow();
        }
    }
}`,
    explanation: 'Tasks read separate ranges and keep local sums, avoiding shared writes. Future.get makes completion visible and propagates task failure. O(n) total work, O(1) auxiliary state for a fixed number of workers; thread startup may outweigh any speedup on small arrays.',
    question: 'Why release the owned executor in finally?',
    options: ['To sort completed futures', 'To avoid leaving worker threads alive when awaiting a result fails', 'To turn exceptions into a zero sum'],
    answer: 1, hint: 'Normal completion is not the only exit path.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ExecutorService.html',
  },
  {
    id: 'java-atomic-maximum', language: 'Java', level: 'Expert',
    title: 'Coordinate a maximum with atomic updates', category: 'Memory visibility & atomic reduction',
    roadmapTopics: ['Concurrency', 'Threads', 'Java Memory Model', 'Lambda Expressions'],
    description: 'Maintain a shared maximum without a racy read-then-write operation.',
    apis: ['AtomicInteger.accumulateAndGet()', 'Math::max', 'Future.get()'], minutes: 40,
    prompt: 'Return the maximum as OptionalInt, or empty for an empty array. Submit two disjoint ranges to an owned two-thread executor and update one AtomicInteger initialized to Integer.MIN_VALUE using accumulateAndGet(value, Math::max). Wait for both tasks; preserve input. Propagate interruption/task failure and always shut down the executor in finally. A volatile int with separate read/write steps is not sufficient.',
    example: '[-9, -2, -7] -> OptionalInt[-2]\n[] -> OptionalInt.empty',
    starter: `import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

class Solution {
    static OptionalInt concurrentMaximum(int[] values) throws InterruptedException, ExecutionException {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

class Solution {
    private static void update(int[] values, int start, int end, AtomicInteger maximum) {
        for (int index = start; index < end; index++) maximum.accumulateAndGet(values[index], Math::max);
    }
    static OptionalInt concurrentMaximum(int[] values) throws InterruptedException, ExecutionException {
        if (values.length == 0) return OptionalInt.empty();
        AtomicInteger maximum = new AtomicInteger(Integer.MIN_VALUE);
        ExecutorService workers = Executors.newFixedThreadPool(2);
        try {
            int middle = values.length / 2;
            Future<?> left = workers.submit(() -> update(values, 0, middle, maximum));
            Future<?> right = workers.submit(() -> update(values, middle, values.length, maximum));
            left.get();
            right.get();
            return OptionalInt.of(maximum.get());
        } finally {
            workers.shutdownNow();
        }
    }
}`,
    explanation: 'The accumulator performs an atomic read-modify-write; its function must be side-effect-free because it may be retried under contention. Fixed-worker bookkeeping uses O(1) extra space. There are n updates, with contention-dependent retries; parallel execution is not a guaranteed speedup.',
    question: 'Why must the function passed to accumulateAndGet be side-effect-free?',
    options: ['It is never executed', 'It must return an OptionalInt', 'It can be reapplied when an atomic update is retried'],
    answer: 2, hint: 'A competing update may invalidate an attempted change.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html#accumulateAndGet(int,java.util.function.IntBinaryOperator)',
  },
  {
    id: 'java-future-merge', language: 'Java', level: 'Expert',
    title: 'Compose independently sorted chunks', category: 'Future composition & merge algorithms',
    roadmapTopics: ['Concurrency', 'Functional Composition', 'Lambda Expressions', 'Arrays'],
    description: 'Combine two asynchronous sort results with a linear two-pointer merge.',
    apis: ['CompletableFuture.supplyAsync()', 'thenCombine()', 'Arrays.copyOf()'], minutes: 40,
    prompt: 'Return one sorted array containing all elements of left and right, retaining duplicates and preserving both inputs. Use an owned two-thread executor and CompletableFuture.supplyAsync to copy and sort each chunk independently with Arrays.sort. Combine them using thenCombine and a manual two-pointer merge; do not sort the concatenation. Await with get(), propagate failures/interruption, and shut down the executor in finally.',
    example: '[4, 1, 4], [3, 2] -> [1, 2, 3, 4, 4]',
    starter: `import java.util.*;
import java.util.concurrent.*;

class Solution {
    static int[] parallelMerge(int[] left, int[] right) throws InterruptedException, ExecutionException {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.*;
import java.util.concurrent.*;

class Solution {
    private static int[] sortedCopy(int[] values) {
        int[] result = Arrays.copyOf(values, values.length);
        Arrays.sort(result);
        return result;
    }
    private static int[] merge(int[] left, int[] right) {
        int[] result = new int[left.length + right.length];
        int i = 0, j = 0, write = 0;
        while (i < left.length && j < right.length) {
            result[write++] = left[i] <= right[j] ? left[i++] : right[j++];
        }
        while (i < left.length) result[write++] = left[i++];
        while (j < right.length) result[write++] = right[j++];
        return result;
    }
    static int[] parallelMerge(int[] left, int[] right) throws InterruptedException, ExecutionException {
        ExecutorService workers = Executors.newFixedThreadPool(2);
        try {
            CompletableFuture<int[]> first = CompletableFuture.supplyAsync(() -> sortedCopy(left), workers);
            CompletableFuture<int[]> second = CompletableFuture.supplyAsync(() -> sortedCopy(right), workers);
            return first.thenCombine(second, Solution::merge).get();
        } finally {
            workers.shutdownNow();
        }
    }
}`,
    explanation: 'thenCombine waits for both successful results, without depending on which sort finishes first. Copies preserve caller ownership; the final merge is O(n + m). Total work is O(n log(n + 1) + m log(m + 1) + n + m), with O(n + m) extra storage. Arrays must be small enough that the combined result fits a Java array.',
    question: 'When does the function supplied to thenCombine receive its two inputs?',
    options: ['After both input stages complete successfully', 'After only the faster stage completes', 'Before either sort starts'],
    answer: 0, hint: 'The merge needs both sorted chunks.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/CompletableFuture.html#thenCombine(java.util.concurrent.CompletionStage,java.util.function.BiFunction)',
  },
  {
    id: 'java-lcs', language: 'Java', level: 'Expert',
    title: 'Build a Unicode subsequence DP table', category: 'Dynamic programming & multidimensional arrays',
    roadmapTopics: ['Arrays', 'Strings and Methods', 'Loops', 'Math Operations'],
    description: 'Implement the longest common subsequence recurrence over code points.',
    apis: ['String.codePoints()', 'int[][]', 'Math.max()'], minutes: 40,
    prompt: 'Return the length of the longest common subsequence of two non-null well-formed Unicode strings, counted in code points. A subsequence need not be contiguous. Materialize code-point arrays and implement the two-dimensional prefix DP recurrence yourself. Empty input gives zero. Inputs contain at most 1000 code points each; do not use a library LCS implementation.',
    example: '"abcde", "ace" -> 3\n"🦀", "🦊" -> 0\n"", "abc" -> 0',
    starter: `class Solution {
    static int lcsLength(String first, String second) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `class Solution {
    static int lcsLength(String first, String second) {
        int[] a = first.codePoints().toArray();
        int[] b = second.codePoints().toArray();
        int[][] table = new int[a.length + 1][b.length + 1];
        for (int i = 1; i <= a.length; i++) {
            for (int j = 1; j <= b.length; j++) {
                table[i][j] = a[i - 1] == b[j - 1]
                    ? table[i - 1][j - 1] + 1
                    : Math.max(table[i - 1][j], table[i][j - 1]);
            }
        }
        return table[a.length][b.length];
    }
}`,
    explanation: 'The extra row and column represent empty prefixes. Matching code points extend a diagonal subsequence; otherwise the best prefix excludes one endpoint. O((n + 1)(m + 1)) time and space for n and m code points. Shared surrogate halves must not count as matching characters.',
    question: 'Why is the first row and column initialized to zero?',
    options: ['They represent empty prefixes', 'Every subsequence starts at index one', 'They store sorted character values'],
    answer: 0, hint: 'A sequence has no nonempty common subsequence with the empty sequence.',
    docs: 'https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html#codePoints()',
  },
]
