import { rustRoadmapExercises } from './rust-roadmap.ts'
import { javaRoadmapExercises } from './java-roadmap.ts'
import { dsaExercises } from './dsa-exercises.ts'
import { getAlgorithm } from './algorithms.ts'

export type Language = 'Rust' | 'Java'
export const levels = ['Beginner', 'Medium', 'Senior', 'Expert'] as const
export type Level = (typeof levels)[number]

export interface Exercise {
  id: string
  language: Language
  level: Level
  title: string
  category: string
  roadmapTopics?: string[]
  description: string
  apis: string[]
  minutes: number
  prompt: string
  example: string
  starter: string
  solution: string
  explanation: string
  question: string
  options: string[]
  answer: number
  hint: string
  docs: string
}

export const exercises: Exercise[] = [
  {
    id: 'rust-max',
    roadmapTopics: ['Language Basics', 'Array', 'Option and Result Enumerations'],
    language: 'Rust',
    level: 'Beginner',
    title: 'Find your footing with iterators',
    category: 'Arrays & iteration',
    description:
      'Traverse a collection and find its largest element, the idiomatic way.',
    apis: ['iter()', 'max()', 'copied()'],
    minutes: 10,
    prompt:
      'Return the largest integer in a slice. Return None for an empty slice. Use iterator methods rather than sorting the input.',
    example: '[3, 9, 2, 7] → Some(9)\n[] → None',
    starter:
      'fn maximum(values: &[i32]) -> Option<i32> {\n    // Find the largest value without sorting.\n    todo!()\n}',
    solution:
      'fn maximum(values: &[i32]) -> Option<i32> {\n    values.iter().max().copied()\n}',
    explanation:
      'iter() borrows each element. max() returns an Option<&i32>; copied() turns it into Option<i32>. This takes O(n) time and O(1) extra space.',
    question: 'What does values.iter().max() return for an &[i32]?',
    options: ['i32', 'Option<&i32>', 'Option<usize>'],
    answer: 1,
    hint: 'An iterator over a borrowed slice yields references. An empty slice has no maximum.',
    docs: 'https://doc.rust-lang.org/std/iter/trait.Iterator.html#method.max',
  },
  {
    id: 'rust-reverse',
    roadmapTopics: ['Vector', 'Ownership Rules & Memory Safety'],
    language: 'Rust',
    level: 'Beginner',
    title: 'Turn a sequence around',
    category: 'Vectors & ownership',
    description:
      'Build a reversed vector while keeping the original collection intact.',
    apis: ['rev()', 'collect()', 'copied()'],
    minutes: 10,
    prompt:
      'Return a new Vec<i32> containing the input slice in reverse order. Do not mutate the input. Handle empty slices.',
    example: '[1, 2, 3] → [3, 2, 1]\n[] → []',
    starter:
      'fn reversed(values: &[i32]) -> Vec<i32> {\n    // Borrow, reverse, and collect.\n    todo!()\n}',
    solution:
      'fn reversed(values: &[i32]) -> Vec<i32> {\n    values.iter().rev().copied().collect()\n}',
    explanation:
      'rev() reverses a double-ended iterator without allocating. copied() produces owned integers and collect() builds the output vector. O(n) time and space.',
    question: 'Which operation actually allocates the output vector here?',
    options: ['iter()', 'rev()', 'collect()'],
    answer: 2,
    hint: 'Iterator adapters are lazy; the terminal operation builds the collection.',
    docs: 'https://doc.rust-lang.org/std/iter/trait.Iterator.html#method.collect',
  },
  {
    id: 'rust-frequency',
    roadmapTopics: ['Hashmap', 'Borrowing, References and Slices'],
    language: 'Rust',
    level: 'Medium',
    title: 'Make every occurrence count',
    category: 'Hash maps',
    description:
      'Turn repeated values into a frequency map using the entry API.',
    apis: ['HashMap', 'entry()', 'or_insert()'],
    minutes: 15,
    prompt:
      'Count occurrences of every integer in a slice and return a HashMap<i32, usize>. An empty slice should produce an empty map.',
    example:
      '[2, 1, 2, 3, 1, 2] → {1: 2, 2: 3, 3: 1}\nMap order is unspecified.',
    starter:
      'use std::collections::HashMap;\n\nfn frequencies(values: &[i32]) -> HashMap<i32, usize> {\n    let mut counts = HashMap::new();\n    // Update each value through the entry API.\n    counts\n}',
    solution:
      'use std::collections::HashMap;\n\nfn frequencies(values: &[i32]) -> HashMap<i32, usize> {\n    let mut counts = HashMap::new();\n    for &value in values {\n        *counts.entry(value).or_insert(0) += 1;\n    }\n    counts\n}',
    explanation:
      'entry() unifies lookup and insertion. or_insert(0) returns a mutable reference to the count, which is dereferenced to increment it. Expected O(n) time.',
    question: 'What does or_insert(0) return?',
    options: [
      'A mutable reference to the stored value',
      'A copy of the previous value',
      'A boolean indicating insertion',
    ],
    answer: 0,
    hint: 'The result can be dereferenced and updated in place.',
    docs: 'https://doc.rust-lang.org/std/collections/hash_map/enum.Entry.html#method.or_insert',
  },
  {
    id: 'rust-brackets',
    roadmapTopics: ['Stack', 'Pattern Matching & Destructuring', 'String'],
    language: 'Rust',
    level: 'Medium',
    title: 'Keep your brackets balanced',
    category: 'Stacks & strings',
    description: 'Use a vector as a stack to validate nested parentheses.',
    apis: ['Vec::push()', 'Vec::pop()', 'chars()'],
    minutes: 15,
    prompt:
      'Check whether a string containing only (, ), [, ], {, and } is balanced. Reject any other character. The empty string is balanced.',
    example: '"{[()]}" → true\n"([)]" → false',
    starter:
      'fn balanced(input: &str) -> bool {\n    let mut stack = Vec::new();\n    // Push opening brackets and match closing ones.\n    todo!()\n}',
    solution:
      "fn balanced(input: &str) -> bool {\n    let mut stack = Vec::new();\n    for ch in input.chars() {\n        match ch {\n            '(' => stack.push(')'),\n            '[' => stack.push(']'),\n            '{' => stack.push('}'),\n            ')' | ']' | '}' => {\n                if stack.pop() != Some(ch) { return false; }\n            }\n            _ => return false,\n        }\n    }\n    stack.is_empty()\n}",
    explanation:
      'Store the expected closing bracket on a Vec. pop() returns None instead of panicking on an empty stack, so unmatched closing brackets fail safely. O(n) time and space.',
    question: 'What happens when pop() is called on an empty Vec?',
    options: ['It panics', 'It returns None', 'It returns the default value'],
    answer: 1,
    hint: 'The return type of pop() is Option<T>.',
    docs: 'https://doc.rust-lang.org/std/vec/struct.Vec.html#method.pop',
  },
  {
    id: 'rust-intervals',
    roadmapTopics: ['Borrowing, References and Slices', 'Vector'],
    language: 'Rust',
    level: 'Senior',
    title: 'Bring overlapping intervals together',
    category: 'Sorting & borrowing',
    description:
      'Combine sorting and mutable access to merge overlapping ranges.',
    apis: ['sort_unstable_by_key()', 'last_mut()', 'max()'],
    minutes: 25,
    prompt:
      'Merge overlapping closed intervals (start <= end). Sort by start, then extend the last merged interval when ranges overlap. Touching endpoints count as overlap.',
    example: '[(1, 3), (2, 6), (8, 10)] → [(1, 6), (8, 10)]\n[] → []',
    starter:
      'fn merge(mut intervals: Vec<(i32, i32)>) -> Vec<(i32, i32)> {\n    // Sort, then merge into an output vector.\n    todo!()\n}',
    solution:
      'fn merge(mut intervals: Vec<(i32, i32)>) -> Vec<(i32, i32)> {\n    intervals.sort_unstable_by_key(|&(start, _)| start);\n    let mut merged: Vec<(i32, i32)> = Vec::new();\n    for (start, end) in intervals {\n        if let Some(last) = merged.last_mut() {\n            if start <= last.1 {\n                last.1 = last.1.max(end);\n                continue;\n            }\n        }\n        merged.push((start, end));\n    }\n    merged\n}',
    explanation:
      'last_mut() gives exclusive access to the last output interval. Sorting costs O(n log n); the merge pass is O(n). Stable sorting is unnecessary for equal starts.',
    question: 'Why use last_mut() rather than last()?',
    options: [
      'It removes the last interval',
      'It avoids sorting',
      'It allows updating the interval in place',
    ],
    answer: 2,
    hint: 'The end of an existing interval must be extended.',
    docs: 'https://doc.rust-lang.org/std/primitive.slice.html#method.last_mut',
  },
  {
    id: 'rust-heap',
    roadmapTopics: ['Binary Heap', 'Traits'],
    language: 'Rust',
    level: 'Senior',
    title: 'Keep only the top k',
    category: 'Heaps & ordering',
    description: 'Find the kth largest number with a size-limited min-heap.',
    apis: ['BinaryHeap', 'Reverse', 'peek()'],
    minutes: 25,
    prompt:
      'Return the kth largest value, counting duplicates, or None when k is zero or exceeds the input length. Keep only k elements in a heap.',
    example: '[3, 2, 1, 5, 6, 4], k = 2 → Some(5)\n[3], k = 0 → None',
    starter:
      'use std::{cmp::Reverse, collections::BinaryHeap};\n\nfn kth_largest(values: &[i32], k: usize) -> Option<i32> {\n    // Keep the k largest values in a min-heap.\n    todo!()\n}',
    solution:
      'use std::{cmp::Reverse, collections::BinaryHeap};\n\nfn kth_largest(values: &[i32], k: usize) -> Option<i32> {\n    if k == 0 || k > values.len() { return None; }\n    let mut heap = BinaryHeap::new();\n    for &value in values {\n        heap.push(Reverse(value));\n        if heap.len() > k { heap.pop(); }\n    }\n    heap.peek().map(|&Reverse(value)| value)\n}',
    explanation:
      'BinaryHeap is a max-heap by default. Reverse makes the smallest retained element the root. Removing it keeps the k largest values. O(n log k) time and O(k) space.',
    question: 'What is at the root of BinaryHeap<Reverse<i32>>?',
    options: [
      'The smallest value',
      'The largest value',
      'The most recently inserted value',
    ],
    answer: 0,
    hint: 'Reverse flips the normal comparison ordering.',
    docs: 'https://doc.rust-lang.org/std/collections/struct.BinaryHeap.html',
  },
  {
    id: 'rust-bfs',
    roadmapTopics: ['Queue', 'Hashset'],
    language: 'Rust',
    level: 'Expert',
    title: 'Explore a graph, one layer at a time',
    category: 'Graphs & queues',
    description:
      'Compose a queue and a set to find an unweighted shortest path.',
    apis: ['VecDeque', 'HashSet::insert()', 'pop_front()'],
    minutes: 30,
    prompt:
      'Given an adjacency list with valid vertex indices, return the fewest edges from start to goal. Return None for invalid endpoints or an unreachable goal. Mark vertices visited when enqueuing.',
    example: 'graph = [[1, 2], [3], [3], []]\nstart = 0, goal = 3 → Some(2)',
    starter:
      'use std::collections::{HashSet, VecDeque};\n\nfn shortest_path(graph: &[Vec<usize>], start: usize, goal: usize) -> Option<usize> {\n    // Traverse breadth-first and track distances.\n    todo!()\n}',
    solution:
      'use std::collections::{HashSet, VecDeque};\n\nfn shortest_path(graph: &[Vec<usize>], start: usize, goal: usize) -> Option<usize> {\n    if start >= graph.len() || goal >= graph.len() { return None; }\n    let mut seen = HashSet::from([start]);\n    let mut queue = VecDeque::from([(start, 0)]);\n    while let Some((node, distance)) = queue.pop_front() {\n        if node == goal { return Some(distance); }\n        for &next in &graph[node] {\n            if seen.insert(next) {\n                queue.push_back((next, distance + 1));\n            }\n        }\n    }\n    None\n}',
    explanation:
      'VecDeque provides efficient FIFO operations. HashSet::insert returns true only for newly visited vertices, eliminating a separate contains lookup. O(V + E) time and O(V) space.',
    question: 'Why mark a vertex visited when it is enqueued?',
    options: [
      'To sort the queue',
      'To prevent duplicate queue entries',
      'To make this a depth-first search',
    ],
    answer: 1,
    hint: 'Several vertices in one layer can point to the same neighbor.',
    docs: 'https://doc.rust-lang.org/std/collections/struct.VecDeque.html',
  },
  {
    id: 'rust-dijkstra',
    roadmapTopics: ['Binary Heap', 'Option and Result Enumerations'],
    language: 'Rust',
    level: 'Expert',
    title: 'Find the least expensive route',
    category: 'Weighted graphs',
    description:
      'Use tuple ordering and a priority queue to implement Dijkstra.',
    apis: ['BinaryHeap', 'Reverse<(usize, usize)>', 'checked_add()'],
    minutes: 40,
    prompt:
      'Return shortest distances from start in a graph of (neighbor, nonnegative weight) edges with valid indices. Use usize::MAX for unreachable nodes. Assume all path distances fit below usize::MAX. An invalid start returns all unreachable distances.',
    example: 'graph = [[(1, 4), (2, 1)], [], [(1, 2)]]\nstart = 0 → [0, 3, 1]',
    starter:
      'use std::{cmp::Reverse, collections::BinaryHeap};\n\nfn distances(graph: &[Vec<(usize, usize)>], start: usize) -> Vec<usize> {\n    // Prioritize the smallest distance, not the vertex ID.\n    todo!()\n}',
    solution:
      'use std::{cmp::Reverse, collections::BinaryHeap};\n\nfn distances(graph: &[Vec<(usize, usize)>], start: usize) -> Vec<usize> {\n    let mut dist = vec![usize::MAX; graph.len()];\n    if start >= graph.len() { return dist; }\n    dist[start] = 0;\n    let mut heap = BinaryHeap::from([Reverse((0, start))]);\n    while let Some(Reverse((cost, node))) = heap.pop() {\n        if cost != dist[node] { continue; }\n        for &(next, weight) in &graph[node] {\n            if let Some(candidate) = cost.checked_add(weight) {\n                if candidate < dist[next] {\n                    dist[next] = candidate;\n                    heap.push(Reverse((candidate, next)));\n                }\n            }\n        }\n    }\n    dist\n}',
    explanation:
      'Tuples compare lexicographically, so distance must come first. Reverse selects the lowest cost; outdated heap entries are skipped. checked_add avoids integer overflow. O((V + E) log(V + E)) time with lazy heap entries.',
    question: 'Why store (distance, vertex) instead of (vertex, distance)?',
    options: [
      'Tuples cannot contain duplicate values',
      'The vertex must be mutable',
      'Tuple ordering compares the first field first',
    ],
    answer: 2,
    hint: 'The heap uses the Ord implementation of the entire tuple.',
    docs: 'https://doc.rust-lang.org/std/cmp/struct.Reverse.html',
  },
  {
    id: 'java-max',
    roadmapTopics: ['Arrays', 'Loops', 'Optionals'],
    language: 'Java',
    level: 'Beginner',
    title: 'Find your footing with streams',
    category: 'Arrays & iteration',
    description: 'Find the maximum without a loop using primitive stream APIs.',
    apis: ['Arrays.stream()', 'IntStream.max()', 'OptionalInt'],
    minutes: 10,
    prompt:
      'Return the largest integer in an int array as an OptionalInt. Return OptionalInt.empty() for empty input. Do not sort or mutate the array.',
    example: '[3, 9, 2, 7] → OptionalInt[9]\n[] → OptionalInt.empty',
    starter:
      'import java.util.Arrays;\nimport java.util.OptionalInt;\n\nclass Solution {\n    static OptionalInt maximum(int[] values) {\n        // Use a primitive stream.\n        throw new UnsupportedOperationException("TODO");\n    }\n}',
    solution:
      'import java.util.Arrays;\nimport java.util.OptionalInt;\n\nclass Solution {\n    static OptionalInt maximum(int[] values) {\n        return Arrays.stream(values).max();\n    }\n}',
    explanation:
      'Arrays.stream(int[]) creates an IntStream without boxing. max() returns OptionalInt to represent the empty case. O(n) time and O(1) extra space.',
    question: 'Why does IntStream.max() return OptionalInt instead of int?',
    options: [
      'An empty stream has no maximum',
      'The maximum is always nullable',
      'Streams only support objects',
    ],
    answer: 0,
    hint: 'Consider an empty input array.',
    docs: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/IntStream.html#max()',
  },
  {
    id: 'java-reverse',
    roadmapTopics: ['Array vs ArrayList', 'Pass by Value / Pass by Reference'],
    language: 'Java',
    level: 'Beginner',
    title: 'Turn a sequence around',
    category: 'Lists & mutability',
    description:
      'Reverse a list copy without changing the caller’s collection.',
    apis: ['ArrayList', 'Collections.reverse()', 'List'],
    minutes: 10,
    prompt:
      'Return a reversed copy of a List<Integer>. Keep the input unchanged, including when it is an immutable List.of() list. Empty input returns an empty list.',
    example: '[1, 2, 3] → [3, 2, 1]\nOriginal input stays [1, 2, 3].',
    starter:
      'import java.util.*;\n\nclass Solution {\n    static List<Integer> reversed(List<Integer> values) {\n        // Make a mutable copy before reversing.\n        throw new UnsupportedOperationException("TODO");\n    }\n}',
    solution:
      'import java.util.*;\n\nclass Solution {\n    static List<Integer> reversed(List<Integer> values) {\n        List<Integer> result = new ArrayList<>(values);\n        Collections.reverse(result);\n        return result;\n    }\n}',
    explanation:
      'The ArrayList constructor copies the elements into a mutable list. Collections.reverse mutates its argument, so copying preserves the input. O(n) time and space.',
    question:
      'What happens when Collections.reverse tries to modify a multi-element List.of() list?',
    options: [
      'It returns a new list',
      'It throws UnsupportedOperationException',
      'It silently does nothing',
    ],
    answer: 1,
    hint: 'List.of() produces an unmodifiable list.',
    docs: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Collections.html#reverse(java.util.List)',
  },
  {
    id: 'java-frequency',
    roadmapTopics: ['Map', 'Lambda Expressions'],
    language: 'Java',
    level: 'Medium',
    title: 'Make every occurrence count',
    category: 'Hash maps',
    description:
      'Build a frequency map with a single expressive map operation.',
    apis: ['HashMap', 'merge()', 'Integer::sum'],
    minutes: 15,
    prompt:
      'Count occurrences of each integer in an array. Return a Map<Integer, Integer>, using Map.merge to update counts. An empty input produces an empty map.',
    example: '[2, 1, 2, 3, 1, 2] → {1=2, 2=3, 3=1}\nMap order is unspecified.',
    starter:
      'import java.util.*;\n\nclass Solution {\n    static Map<Integer, Integer> frequencies(int[] values) {\n        Map<Integer, Integer> counts = new HashMap<>();\n        // Merge each occurrence into the map.\n        return counts;\n    }\n}',
    solution:
      'import java.util.*;\n\nclass Solution {\n    static Map<Integer, Integer> frequencies(int[] values) {\n        Map<Integer, Integer> counts = new HashMap<>();\n        for (int value : values) {\n            counts.merge(value, 1, Integer::sum);\n        }\n        return counts;\n    }\n}',
    explanation:
      'merge inserts 1 for an absent key, or combines the existing count with 1 using Integer::sum. Expected O(n) time and O(u) space for u distinct values.',
    question: 'What does merge(key, 1, Integer::sum) do when key is absent?',
    options: [
      'Throws an exception',
      'Calls sum with null',
      'Inserts the value 1',
    ],
    answer: 2,
    hint: 'The combining function is only needed when a non-null mapping already exists.',
    docs: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html#merge(K,V,java.util.function.BiFunction)',
  },
  {
    id: 'java-brackets',
    roadmapTopics: ['Stack', 'Queue', 'Strings and Methods'],
    language: 'Java',
    level: 'Medium',
    title: 'Keep your brackets balanced',
    category: 'Stacks & strings',
    description: 'Use a modern deque instead of the legacy Stack class.',
    apis: ['ArrayDeque', 'push()', 'poll()'],
    minutes: 15,
    prompt:
      'Validate nested (), [], and {} brackets. Reject all other characters. Empty input is balanced. Use ArrayDeque as a stack.',
    example: '"{[()]}" → true\n"([)]" → false',
    starter:
      'import java.util.*;\n\nclass Solution {\n    static boolean balanced(String input) {\n        Deque<Character> stack = new ArrayDeque<>();\n        // Match every closing bracket to the stack head.\n        return false;\n    }\n}',
    solution:
      "import java.util.*;\n\nclass Solution {\n    static boolean balanced(String input) {\n        Deque<Character> stack = new ArrayDeque<>();\n        for (char ch : input.toCharArray()) {\n            switch (ch) {\n                case '(' -> stack.push(')');\n                case '[' -> stack.push(']');\n                case '{' -> stack.push('}');\n                case ')', ']', '}' -> {\n                    if (!Objects.equals(stack.poll(), ch)) return false;\n                }\n                default -> { return false; }\n            }\n        }\n        return stack.isEmpty();\n    }\n}",
    explanation:
      'push adds to the head; poll removes from the same end and returns null for an empty deque. Objects.equals handles null without unsafe unboxing. O(n) time and space.',
    question: 'How does poll() differ from pop() on an empty ArrayDeque?',
    options: [
      'poll() returns null; pop() throws',
      'Both return null',
      'poll() throws; pop() returns null',
    ],
    answer: 0,
    hint: 'Deque provides both exception-throwing and special-value methods.',
    docs: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html',
  },
  {
    id: 'java-intervals',
    roadmapTopics: ['Arrays', 'Lambda Expressions', 'Interfaces'],
    language: 'Java',
    level: 'Senior',
    title: 'Bring overlapping intervals together',
    category: 'Sorting & comparators',
    description:
      'Sort safely with a comparator, then merge a sequence of ranges.',
    apis: ['Arrays.sort()', 'Comparator.comparingInt()', 'toArray()'],
    minutes: 25,
    prompt:
      'Merge overlapping closed int[2] intervals where start <= end. You may reorder the input array, but do not modify its inner arrays. Touching endpoints overlap. Return an int[][].',
    example: '[[1, 3], [2, 6], [8, 10]] → [[1, 6], [8, 10]]\n[] → []',
    starter:
      'import java.util.*;\n\nclass Solution {\n    static int[][] merge(int[][] intervals) {\n        // Sort by start with an overflow-safe comparator.\n        throw new UnsupportedOperationException("TODO");\n    }\n}',
    solution:
      'import java.util.*;\n\nclass Solution {\n    static int[][] merge(int[][] intervals) {\n        Arrays.sort(intervals, Comparator.comparingInt(a -> a[0]));\n        List<int[]> result = new ArrayList<>();\n        for (int[] interval : intervals) {\n            if (result.isEmpty() || result.get(result.size() - 1)[1] < interval[0]) {\n                result.add(interval.clone());\n            } else {\n                int[] last = result.get(result.size() - 1);\n                last[1] = Math.max(last[1], interval[1]);\n            }\n        }\n        return result.toArray(int[][]::new);\n    }\n}',
    explanation:
      'comparingInt avoids overflow from subtraction-based comparators. clone() prevents aliasing the input intervals. Sorting dominates at O(n log n) time, with O(n) output space.',
    question: 'Why prefer comparingInt(a -> a[0]) over (a, b) -> a[0] - b[0]?',
    options: [
      'It always sorts in reverse',
      'Subtraction can overflow and break ordering',
      'Arrays.sort requires it',
    ],
    answer: 1,
    hint: 'Consider Integer.MIN_VALUE and Integer.MAX_VALUE.',
    docs: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Comparator.html#comparingInt(java.util.function.ToIntFunction)',
  },
  {
    id: 'java-heap',
    roadmapTopics: ['Queue', 'Generic Collections', 'Optionals'],
    language: 'Java',
    level: 'Senior',
    title: 'Keep only the top k',
    category: 'Priority queues',
    description:
      'Find the kth largest value without sorting the entire collection.',
    apis: ['PriorityQueue', 'offer()', 'peek()'],
    minutes: 25,
    prompt:
      'Return the kth largest integer, counting duplicates, as an OptionalInt. Return empty for k <= 0 or k > input length. Retain at most k elements after each iteration.',
    example:
      '[3, 2, 1, 5, 6, 4], k = 2 → OptionalInt[5]\n[1], k = 2 → OptionalInt.empty',
    starter:
      'import java.util.*;\n\nclass Solution {\n    static OptionalInt kthLargest(int[] values, int k) {\n        // Keep the k largest values in a min-heap.\n        throw new UnsupportedOperationException("TODO");\n    }\n}',
    solution:
      'import java.util.*;\n\nclass Solution {\n    static OptionalInt kthLargest(int[] values, int k) {\n        if (k <= 0 || k > values.length) return OptionalInt.empty();\n        PriorityQueue<Integer> heap = new PriorityQueue<>();\n        for (int value : values) {\n            heap.offer(value);\n            if (heap.size() > k) heap.poll();\n        }\n        return OptionalInt.of(heap.peek());\n    }\n}',
    explanation:
      'PriorityQueue uses natural ordering by default: its head is the minimum. Evicting that minimum keeps the k largest values. O(n log k) time and O(k) space.',
    question: 'Does iterating a PriorityQueue produce sorted elements?',
    options: [
      'Yes, smallest first',
      'Yes, largest first',
      'No, iteration order is not guaranteed',
    ],
    answer: 2,
    hint: 'Only the head has an ordering guarantee; repeated poll() calls retrieve priorities.',
    docs: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html',
  },
  {
    id: 'java-bfs',
    roadmapTopics: ['Queue', 'Set', 'Array vs ArrayList'],
    language: 'Java',
    level: 'Expert',
    title: 'Explore a graph, one layer at a time',
    category: 'Graphs & queues',
    description:
      'Find the shortest unweighted path with a FIFO deque and a set.',
    apis: ['ArrayDeque', 'offerLast()', 'HashSet.add()'],
    minutes: 30,
    prompt:
      'Given an adjacency list of valid vertex indices, find the fewest edges from start to goal. Return -1 if an endpoint is invalid or the goal is unreachable.',
    example: 'graph = [[1, 2], [3], [3], []]\nstart = 0, goal = 3 → 2',
    starter:
      'import java.util.*;\n\nclass Solution {\n    static int shortestPath(List<List<Integer>> graph, int start, int goal) {\n        // Process nodes in FIFO order.\n        return -1;\n    }\n}',
    solution:
      'import java.util.*;\n\nclass Solution {\n    static int shortestPath(List<List<Integer>> graph, int start, int goal) {\n        if (start < 0 || goal < 0 || start >= graph.size() || goal >= graph.size()) return -1;\n        Set<Integer> seen = new HashSet<>();\n        Deque<int[]> queue = new ArrayDeque<>();\n        seen.add(start);\n        queue.offerLast(new int[]{start, 0});\n        while (!queue.isEmpty()) {\n            int[] current = queue.pollFirst();\n            if (current[0] == goal) return current[1];\n            for (int next : graph.get(current[0])) {\n                if (seen.add(next)) queue.offerLast(new int[]{next, current[1] + 1});\n            }\n        }\n        return -1;\n    }\n}',
    explanation:
      'offerLast plus pollFirst provides FIFO order. Set.add returns false when a vertex is already present, preventing duplicate work. O(V + E) time and O(V) space.',
    question: 'Which pair of Deque operations gives FIFO traversal?',
    options: [
      'offerLast() and pollFirst()',
      'push() and pop()',
      'offerFirst() and pollFirst()',
    ],
    answer: 0,
    hint: 'Add at one end and remove from the other.',
    docs: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Deque.html',
  },
  {
    id: 'java-dijkstra',
    roadmapTopics: ['Record', 'Queue', 'Lambda Expressions'],
    language: 'Java',
    level: 'Expert',
    title: 'Find the least expensive route',
    category: 'Weighted graphs',
    description:
      'Combine records, comparators, and a priority queue for shortest paths.',
    apis: ['record', 'comparingLong()', 'PriorityQueue'],
    minutes: 40,
    prompt:
      'Implement Dijkstra for valid vertex indices and nonnegative int edge weights. Return long distances; use Long.MAX_VALUE for unreachable nodes. An invalid start returns all unreachable distances. Use Java 17+.',
    example: '0 → 1 (4), 0 → 2 (1), 2 → 1 (2)\nstart = 0 → [0, 3, 1]',
    starter:
      'import java.util.*;\n\nclass Solution {\n    record Edge(int to, int weight) {}\n    record State(int node, long cost) {}\n\n    static long[] distances(List<List<Edge>> graph, int start) {\n        // Prioritize lowest cost and skip stale entries.\n        throw new UnsupportedOperationException("TODO");\n    }\n}',
    solution:
      'import java.util.*;\n\nclass Solution {\n    record Edge(int to, int weight) {}\n    record State(int node, long cost) {}\n\n    static long[] distances(List<List<Edge>> graph, int start) {\n        long[] dist = new long[graph.size()];\n        Arrays.fill(dist, Long.MAX_VALUE);\n        if (start < 0 || start >= graph.size()) return dist;\n        var queue = new PriorityQueue<State>(Comparator.comparingLong(State::cost));\n        dist[start] = 0;\n        queue.offer(new State(start, 0));\n        while (!queue.isEmpty()) {\n            State current = queue.poll();\n            if (current.cost() != dist[current.node()]) continue;\n            for (Edge edge : graph.get(current.node())) {\n                long candidate = current.cost() + edge.weight();\n                if (candidate < dist[edge.to()]) {\n                    dist[edge.to()] = candidate;\n                    queue.offer(new State(edge.to(), candidate));\n                }\n            }\n        }\n        return dist;\n    }\n}',
    explanation:
      'Records represent immutable queue entries. comparingLong orders by cost without narrowing or subtraction. A stale entry is skipped after a better path has been found. O((V + E) log(V + E)) time with lazy queue entries.',
    question: 'Why skip an entry whose cost no longer matches dist[node]?',
    options: [
      'Records cannot be reused',
      'A shorter route has already superseded it',
      'The graph must be sorted',
    ],
    answer: 1,
    hint: 'Java PriorityQueue does not automatically update an old entry when a distance improves.',
    docs: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Comparator.html#comparingLong(java.util.function.ToLongFunction)',
  },
]

exercises.push(...rustRoadmapExercises, ...javaRoadmapExercises, ...dsaExercises)
exercises.sort((left, right) =>
  Number(left.language === 'Java') - Number(right.language === 'Java') ||
  levels.indexOf(left.level) - levels.indexOf(right.level),
)

export function filterExercises(
  language: Language,
  level: Level,
  query: string,
) {
  const search = query.trim().toLowerCase()
  return exercises.filter(
    (exercise) =>
      exercise.language === language &&
      exercise.level === level &&
      [exercise.title, exercise.category, ...exercise.apis,
        ...(exercise.roadmapTopics ?? []), getAlgorithm(exercise.id)?.name ?? '']
        .join(' ')
        .toLowerCase()
        .includes(search),
  )
}
