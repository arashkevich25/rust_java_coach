import type { Exercise } from './curriculum'

export const dsaExercises: Exercise[] = [
  {
    id: 'rust-binary-search', language: 'Rust', level: 'Beginner',
    title: 'Binary search: find the first occurrence', category: 'Searching',
    roadmapTopics: ['Array', 'Control Flow and Constructs', 'Borrowing, References and Slices'],
    description: 'Implement a logarithmic search with explicit interval boundaries.',
    apis: ['&[i32]', 'Option<usize>', 'len()'], minutes: 20,
    prompt: 'Given a sorted, nondecreasing slice, return the first index containing target, or None when absent. Implement binary search yourself in O(log n); do not use position, binary_search, or partition_point. Keep a half-open [left, right) interval and do not mutate the input.',
    example: '[1, 2, 2, 2, 5], target = 2 → Some(1)\n[], target = 2 → None',
    starter: `fn binary_search_first(values: &[i32], target: i32) -> Option<usize> {
    todo!()
}`,
    solution: `fn binary_search_first(values: &[i32], target: i32) -> Option<usize> {
    let (mut left, mut right) = (0, values.len());
    while left < right {
        let middle = left + (right - left) / 2;
        if values[middle] < target {
            left = middle + 1;
        } else {
            right = middle;
        }
    }
    if left < values.len() && values[left] == target {
        Some(left)
    } else {
        None
    }
}`,
    explanation: 'The invariant keeps the first possible match at or after left. Moving right to middle on equality retains earlier duplicates. Each iteration halves the interval: O(log n) time and O(1) space.',
    question: 'Why set right = middle when values[middle] == target?',
    options: ['An earlier occurrence may still exist', 'The array needs sorting', 'Every duplicate must be counted'],
    answer: 0, hint: 'Finding any match is different from finding the first match.',
    docs: 'https://doc.rust-lang.org/std/primitive.slice.html',
  },
  {
    id: 'rust-two-sum', language: 'Rust', level: 'Medium',
    title: 'Two sum: find a complement in one pass', category: 'Hashing',
    roadmapTopics: ['Hashmap', 'Integers', 'Option and Result Enumerations'],
    description: 'Replace a quadratic pair search with a hash-map lookup.',
    apis: ['HashMap::get()', 'entry()', 'or_insert()'], minutes: 25,
    prompt: 'Return distinct indices (first, second), first < second, whose i32 values sum exactly to the i64 target. Prefer the smallest second index, then the smallest first index. Return None if no pair exists. Use a one-pass hash map, not nested loops. Handle extreme i32 values and arbitrary i64 targets without overflow.',
    example: '[2, 7, 11, 15], target = 9 → Some((0, 1))\n[1, 1, 3], target = 4 → Some((0, 2))',
    starter: `use std::collections::HashMap;

fn two_sum(values: &[i32], target: i64) -> Option<(usize, usize)> {
    todo!()
}`,
    solution: `use std::collections::HashMap;

fn two_sum(values: &[i32], target: i64) -> Option<(usize, usize)> {
    if target < 2 * i64::from(i32::MIN) || target > 2 * i64::from(i32::MAX) {
        return None;
    }
    let mut seen = HashMap::new();
    for (second, &value) in values.iter().enumerate() {
        let value = i64::from(value);
        if let Some(&first) = seen.get(&(target - value)) {
            return Some((first, second));
        }
        seen.entry(value).or_insert(second);
    }
    None
}`,
    explanation: 'Lookup before insertion prevents using the same index twice. or_insert keeps the earliest first index. Wide keys and an initial target-range check avoid overflow. Expected O(n) time and O(u) space for u distinct values.',
    question: 'Why look up the complement before inserting the current value?',
    options: ['It sorts the map', 'It prevents pairing an element with itself', 'It removes duplicate values'],
    answer: 1, hint: 'Consider a one-element input [2] with target 4.',
    docs: 'https://doc.rust-lang.org/std/collections/struct.HashMap.html#method.get',
  },
  {
    id: 'rust-longest-unique', language: 'Rust', level: 'Medium',
    title: 'Sliding window: longest distinct substring', category: 'Strings & sequences',
    roadmapTopics: ['String', 'Character', 'Hashmap'],
    description: 'Track last-seen positions to avoid rescanning overlapping substrings.',
    apis: ['chars()', 'enumerate()', 'HashMap::insert()'], minutes: 30,
    prompt: 'Return the length of the longest contiguous substring with no repeated Unicode scalar value (Rust char). Count characters, not bytes or grapheme clusters. Use a sliding window in O(n) character steps. Empty text returns zero.',
    example: '"abba" → 2\n"🦀a🦀b" → 3\n"" → 0',
    starter: `use std::collections::HashMap;

fn longest_unique(text: &str) -> usize {
    todo!()
}`,
    solution: `use std::collections::HashMap;

fn longest_unique(text: &str) -> usize {
    let mut last_seen = HashMap::new();
    let (mut left, mut best) = (0, 0);
    for (right, ch) in text.chars().enumerate() {
        if let Some(previous) = last_seen.insert(ch, right) {
            left = left.max(previous + 1);
        }
        best = best.max(right - left + 1);
    }
    best
}`,
    explanation: 'The window contains no duplicates after left passes the previous occurrence. max prevents moving left backward for an occurrence already outside the window. Expected O(n) character steps and O(u) stored positions.',
    question: 'Why use max(left, previous + 1), rather than assigning previous + 1 directly?',
    options: ['Character indices are always bytes', 'The hash map must stay sorted', 'A previous occurrence may already be outside the window'],
    answer: 2, hint: 'Trace the final a in "abba".',
    docs: 'https://doc.rust-lang.org/std/collections/struct.HashMap.html#method.insert',
  },
  {
    id: 'rust-merge-sort', language: 'Rust', level: 'Senior',
    title: 'Merge sort: divide, sort, and combine', category: 'Sorting',
    roadmapTopics: ['Functions and Method Syntax', 'Vector', 'Borrowing, References and Slices'],
    description: 'Implement the sorting algorithm itself using recursion and a linear merge.',
    apis: ['split_at()', 'Vec::with_capacity()', 'extend_from_slice()'], minutes: 35,
    prompt: 'Return a sorted copy of values using merge sort. Implement the recursive split and two-pointer merge yourself; do not call sort, sort_unstable, or another sorting library. Preserve the input and retain duplicates. Target O(n log n) time and O(n) peak auxiliary storage plus recursion.',
    example: '[5, 1, 4, 1, -2] → [-2, 1, 1, 4, 5]\n[] → []',
    starter: `fn merge_sort(values: &[i32]) -> Vec<i32> {
    todo!()
}`,
    solution: `fn merge_sort(values: &[i32]) -> Vec<i32> {
    if values.len() <= 1 {
        return values.to_vec();
    }
    let (left, right) = values.split_at(values.len() / 2);
    let left = merge_sort(left);
    let right = merge_sort(right);
    let mut result = Vec::with_capacity(values.len());
    let (mut i, mut j) = (0, 0);
    while i < left.len() && j < right.len() {
        if left[i] <= right[j] {
            result.push(left[i]);
            i += 1;
        } else {
            result.push(right[j]);
            j += 1;
        }
    }
    result.extend_from_slice(&left[i..]);
    result.extend_from_slice(&right[j..]);
    result
}`,
    explanation: 'Each recursion level performs linear total merging across its partitions, with log n levels. Choosing the left value on equality is the stable merge rule. Peak temporary storage is O(n), plus O(log n) stack frames.',
    question: 'What is the recurrence for this balanced merge sort?',
    options: ['T(n) = 2T(n/2) + O(n)', 'T(n) = T(n - 1) + O(n)', 'T(n) = O(1)'],
    answer: 0, hint: 'There are two half-size recursive calls and one linear merge.',
    docs: 'https://doc.rust-lang.org/std/vec/struct.Vec.html#method.extend_from_slice',
  },
  {
    id: 'rust-coin-change', language: 'Rust', level: 'Senior',
    title: 'Dynamic programming: minimum coin change', category: 'Dynamic programming',
    roadmapTopics: ['Vector', 'Control Flow and Constructs', 'Option and Result Enumerations'],
    description: 'Build a recurrence over amounts instead of making a greedy choice.',
    apis: ['vec![]', 'usize::min()', 'Option<usize>'], minutes: 35,
    prompt: 'Return the minimum number of coins needed to make amount exactly, with unlimited copies of each denomination. Return None when impossible. Ignore zero denominations. Assume amount <= 10_000. Use bottom-up dynamic programming, not a greedy largest-coin rule.',
    example: 'coins = [1, 3, 4], amount = 6 → Some(2)\ncoins = [2], amount = 3 → None\ncoins = [], amount = 0 → Some(0)',
    starter: `fn minimum_coins(coins: &[usize], amount: usize) -> Option<usize> {
    todo!()
}`,
    solution: `fn minimum_coins(coins: &[usize], amount: usize) -> Option<usize> {
    let unreachable = amount + 1;
    let mut dp = vec![unreachable; amount + 1];
    dp[0] = 0;
    for value in 1..=amount {
        for &coin in coins {
            if coin > 0 && coin <= value {
                dp[value] = dp[value].min(dp[value - coin] + 1);
            }
        }
    }
    if dp[amount] == unreachable { None } else { Some(dp[amount]) }
}`,
    explanation: 'dp[v] is the best solution for exactly v. Every final coin leaves a smaller solved amount. The sentinel exceeds any reachable count because every useful coin is at least one. O(amount × denominations) time and O(amount) space.',
    question: 'Why can taking the largest coin first fail for [1, 3, 4] and amount 6?',
    options: ['Coin values must be sorted', 'Greedy uses 4+1+1, but 3+3 uses fewer coins', 'Dynamic programming cannot reuse a coin'],
    answer: 1, hint: 'Compare three coins with two coins.',
    docs: 'https://doc.rust-lang.org/std/macro.vec.html',
  },
  {
    id: 'rust-union-find', language: 'Rust', level: 'Expert',
    title: 'Union-find: count connected components', category: 'Trees & graphs',
    roadmapTopics: ['Vector', 'Functions and Method Syntax', 'Borrowing, References and Slices'],
    description: 'Implement disjoint sets with path compression and union by size.',
    apis: ['&mut [usize]', 'collect::<Vec<_>>()', 'std::mem::swap()'], minutes: 40,
    prompt: 'For n vertices numbered 0..n, count undirected connected components after applying edges. Implement union-find with path compression and union by size. Self-loops and repeated edges must not reduce the count twice. Return Err("invalid vertex") for any endpoint >= n. n = 0 with no edges returns Ok(0).',
    example: 'n = 5, edges = [(0, 1), (1, 2), (3, 4)] → Ok(2)\nn = 3, edges = [(0, 3)] → Err("invalid vertex")',
    starter: `fn component_count(n: usize, edges: &[(usize, usize)]) -> Result<usize, &'static str> {
    todo!()
}`,
    solution: `fn find(parent: &mut [usize], mut node: usize) -> usize {
    while parent[node] != node {
        parent[node] = parent[parent[node]];
        node = parent[node];
    }
    node
}

fn component_count(n: usize, edges: &[(usize, usize)]) -> Result<usize, &'static str> {
    let mut parent: Vec<_> = (0..n).collect();
    let mut size = vec![1usize; n];
    let mut components = n;
    for &(a, b) in edges {
        if a >= n || b >= n {
            return Err("invalid vertex");
        }
        let mut a = find(&mut parent, a);
        let mut b = find(&mut parent, b);
        if a == b { continue; }
        if size[a] < size[b] {
            std::mem::swap(&mut a, &mut b);
        }
        parent[b] = a;
        size[a] += size[b];
        components -= 1;
    }
    Ok(components)
}`,
    explanation: 'Path halving compresses parent chains. Union by size attaches the smaller root to the larger one. Only successful unions decrement the count. O(n + m α(n)) amortized time and O(n) space.',
    question: 'When should the number of components decrease?',
    options: ['For every input edge', 'For every find call', 'Only when an edge joins two different roots'],
    answer: 2, hint: 'A repeated edge or self-loop changes no connectivity.',
    docs: 'https://doc.rust-lang.org/std/mem/fn.swap.html',
  },
  {
    id: 'java-binary-search', language: 'Java', level: 'Beginner',
    roadmapTopics: ['Arrays', 'Loops', 'Conditionals'],
    title: 'Binary search: find the first occurrence', category: 'Searching',
    description: 'Implement a logarithmic search with explicit interval boundaries.',
    apis: ['int[]', 'array.length', 'Half-open intervals'], minutes: 20,
    prompt: 'Given a sorted, nondecreasing int array, return the first index containing target, or -1 if absent. Implement O(log n) binary search yourself; do not use Arrays.binarySearch or a linear scan. Preserve the input and keep a half-open [left, right) interval.',
    example: '[1, 2, 2, 2, 5], target = 2 → 1\n[], target = 2 → -1',
    starter: `class Solution {
    static int firstIndex(int[] values, int target) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `class Solution {
    static int firstIndex(int[] values, int target) {
        int left = 0, right = values.length;
        while (left < right) {
            int middle = left + (right - left) / 2;
            if (values[middle] < target) left = middle + 1;
            else right = middle;
        }
        return left < values.length && values[left] == target ? left : -1;
    }
}`,
    explanation: 'On equality the midpoint remains a candidate, so moving right to middle finds the earliest duplicate. The midpoint formula avoids left + right overflow. O(log n) time and O(1) space.',
    question: 'Why set right = middle on equality?',
    options: ['An earlier equal value may still exist', 'It removes duplicates', 'Java arrays are one-indexed'],
    answer: 0, hint: 'A successful search still needs to rule out earlier positions.',
    docs: 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html',
  },
  {
    id: 'java-two-sum', language: 'Java', level: 'Medium',
    roadmapTopics: ['Map', 'Data Types', 'Type Casting'],
    title: 'Two sum: find a complement in one pass', category: 'Hashing',
    description: 'Replace a quadratic pair search with a hash-map lookup.',
    apis: ['HashMap', 'get()', 'putIfAbsent()'], minutes: 25,
    prompt: 'Return int[]{first, second}, first < second, whose int values sum exactly to the long target. Prefer the smallest second index, then the smallest first index. Return an empty array if no pair exists. Use a one-pass map and handle extreme int values and arbitrary long targets without overflow.',
    example: '[2, 7, 11, 15], target = 9 → [0, 1]\n[1, 1, 3], target = 4 → [0, 2]',
    starter: `import java.util.*;

class Solution {
    static int[] twoSum(int[] values, long target) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.*;

class Solution {
    static int[] twoSum(int[] values, long target) {
        if (target < 2L * Integer.MIN_VALUE || target > 2L * Integer.MAX_VALUE) return new int[0];
        Map<Long, Integer> seen = new HashMap<>();
        for (int second = 0; second < values.length; second++) {
            long value = values[second];
            Integer first = seen.get(target - value);
            if (first != null) return new int[]{first, second};
            seen.putIfAbsent(value, second);
        }
        return new int[0];
    }
}`,
    explanation: 'Lookup before insertion rules out reusing the current index. putIfAbsent preserves the earliest first index. Long arithmetic and the target-range guard avoid overflow. Expected O(n) time and O(u) space.',
    question: 'Why use putIfAbsent instead of put here?',
    options: ['It sorts the keys', 'It keeps the earliest index for deterministic ties', 'It permits using the same index twice'],
    answer: 1, hint: 'For [1, 1, 3], the required first index is 0.',
    docs: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html#putIfAbsent(K,V)',
  },
  {
    id: 'java-longest-unique', language: 'Java', level: 'Medium',
    roadmapTopics: ['Strings and Methods', 'Map'],
    title: 'Sliding window: longest distinct substring', category: 'Strings & sequences',
    description: 'Track last-seen positions to avoid rescanning overlapping substrings.',
    apis: ['String.codePoints()', 'PrimitiveIterator.OfInt', 'HashMap.put()'], minutes: 30,
    prompt: 'Return the longest contiguous substring length with no repeated Unicode code point. Inputs contain well-formed Unicode. Count code points, not UTF-16 char units or grapheme clusters. Use a sliding window in O(n) code-point steps, without enumerating every substring. Empty input returns zero.',
    example: '"abba" → 2\n"🦀a🦀b" → 3\n"" → 0',
    starter: `import java.util.*;

class Solution {
    static int longestUnique(String text) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.*;

class Solution {
    static int longestUnique(String text) {
        Map<Integer, Integer> lastSeen = new HashMap<>();
        PrimitiveIterator.OfInt points = text.codePoints().iterator();
        int left = 0, right = 0, best = 0;
        while (points.hasNext()) {
            int point = points.nextInt();
            Integer previous = lastSeen.put(point, right);
            if (previous != null) left = Math.max(left, previous + 1);
            best = Math.max(best, right - left + 1);
            right++;
        }
        return best;
    }
}`,
    explanation: 'codePoints() treats a surrogate pair as one item. lastSeen stores code-point positions; the monotonic left boundary prevents reintroducing duplicates. Expected O(n) steps and O(u) extra space.',
    question: 'Why use codePoints() rather than charAt() for this contract?',
    options: ['Strings cannot contain ASCII', 'It automatically removes repeated characters', 'A supplementary Unicode code point occupies two UTF-16 chars'],
    answer: 2, hint: 'An emoji may need a surrogate pair.',
    docs: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html#codePoints()',
  },
  {
    id: 'java-merge-sort', language: 'Java', level: 'Senior',
    roadmapTopics: ['Arrays', 'Attributes and Methods'],
    title: 'Merge sort: divide, sort, and combine', category: 'Sorting',
    description: 'Implement divide-and-conquer sorting rather than delegating to Arrays.sort.',
    apis: ['Arrays.copyOfRange()', 'array.clone()', 'int[]'], minutes: 35,
    prompt: 'Return a sorted copy of an int array using merge sort. Implement recursive splitting and a two-pointer merge; do not call Arrays.sort, streams.sorted, or another sorting function. Preserve the input and retain duplicates. Target O(n log n) time and O(n) peak auxiliary storage plus recursion.',
    example: '[5, 1, 4, 1, -2] → [-2, 1, 1, 4, 5]\n[] → []',
    starter: `import java.util.Arrays;

class Solution {
    static int[] mergeSort(int[] values) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.Arrays;

class Solution {
    static int[] mergeSort(int[] values) {
        if (values.length <= 1) return values.clone();
        int middle = values.length / 2;
        int[] left = mergeSort(Arrays.copyOfRange(values, 0, middle));
        int[] right = mergeSort(Arrays.copyOfRange(values, middle, values.length));
        int[] result = new int[values.length];
        int i = 0, j = 0, output = 0;
        while (i < left.length && j < right.length) {
            result[output++] = left[i] <= right[j] ? left[i++] : right[j++];
        }
        while (i < left.length) result[output++] = left[i++];
        while (j < right.length) result[output++] = right[j++];
        return result;
    }
}`,
    explanation: 'The recurrence 2T(n/2) + O(n) gives O(n log n) time. Copying is allowed for partitioning, but all ordering decisions happen in the merge loop. Peak auxiliary arrays use O(n) storage plus O(log n) stack frames.',
    question: 'Which equality rule makes a merge stable?',
    options: ['Take the left item first when values are equal', 'Take the right item first', 'Remove equal values'],
    answer: 0, hint: 'Preserve the relative order of equal items from the earlier partition.',
    docs: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html#copyOfRange(int%5B%5D,int,int)',
  },
  {
    id: 'java-coin-change', language: 'Java', level: 'Senior',
    roadmapTopics: ['Arrays', 'Loops', 'Math Operations'],
    title: 'Dynamic programming: minimum coin change', category: 'Dynamic programming',
    description: 'Use a bottom-up recurrence rather than a greedy largest-coin rule.',
    apis: ['Arrays.fill()', 'Math.min()', 'int[]'], minutes: 35,
    prompt: 'Return the fewest coins needed for amount exactly, with unlimited copies of each denomination. Return -1 when impossible and ignore nonpositive denominations. Assume 0 <= amount <= 10_000. Implement bottom-up dynamic programming, not a greedy algorithm.',
    example: 'coins = [1, 3, 4], amount = 6 → 2\ncoins = [2], amount = 3 → -1\ncoins = [], amount = 0 → 0',
    starter: `import java.util.Arrays;

class Solution {
    static int minimumCoins(int[] coins, int amount) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.Arrays;

class Solution {
    static int minimumCoins(int[] coins, int amount) {
        int unreachable = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, unreachable);
        dp[0] = 0;
        for (int value = 1; value <= amount; value++) {
            for (int coin : coins) {
                if (coin > 0 && coin <= value) {
                    dp[value] = Math.min(dp[value], dp[value - coin] + 1);
                }
            }
        }
        return dp[amount] == unreachable ? -1 : dp[amount];
    }
}`,
    explanation: 'Trying every possible final denomination reuses solved smaller amounts. The unreachable sentinel never improves another unreachable state. O(amount × denominations) time and O(amount) space.',
    question: 'What does dp[value] represent?',
    options: ['The largest coin not exceeding value', 'The minimum coin count for exactly value', 'The number of possible orderings'],
    answer: 1, hint: 'This is a minimization problem, not a count of combinations.',
    docs: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html#fill(int%5B%5D,int)',
  },
  {
    id: 'java-union-find', language: 'Java', level: 'Expert',
    roadmapTopics: ['Arrays', 'Attributes and Methods'],
    title: 'Union-find: count connected components', category: 'Trees & graphs',
    description: 'Implement disjoint sets with path compression and union by size.',
    apis: ['Arrays.fill()', 'int[] parents', 'IllegalArgumentException'], minutes: 40,
    prompt: 'Count undirected connected components among n vertices numbered 0..n-1. Edges are int[2] pairs. Implement union-find with path compression and union by size. Ignore redundant unions from self-loops or repeated edges. Reject negative n or invalid endpoints with IllegalArgumentException. Zero vertices and no edges returns 0.',
    example: 'n = 5, edges = [[0, 1], [1, 2], [3, 4]] → 2\nn = 3, edges = [[0, 3]] → IllegalArgumentException',
    starter: `import java.util.Arrays;

class Solution {
    static int componentCount(int n, int[][] edges) {
        throw new UnsupportedOperationException("TODO");
    }
}`,
    solution: `import java.util.Arrays;

class Solution {
    static int find(int[] parent, int node) {
        while (parent[node] != node) {
            parent[node] = parent[parent[node]];
            node = parent[node];
        }
        return node;
    }

    static int componentCount(int n, int[][] edges) {
        if (n < 0) throw new IllegalArgumentException("invalid vertex count");
        int[] parent = new int[n], size = new int[n];
        Arrays.fill(size, 1);
        for (int i = 0; i < n; i++) parent[i] = i;
        int components = n;
        for (int[] edge : edges) {
            int a = edge[0], b = edge[1];
            if (a < 0 || b < 0 || a >= n || b >= n) {
                throw new IllegalArgumentException("invalid vertex");
            }
            a = find(parent, a);
            b = find(parent, b);
            if (a == b) continue;
            if (size[a] < size[b]) {
                int swap = a; a = b; b = swap;
            }
            parent[b] = a;
            size[a] += size[b];
            components--;
        }
        return components;
    }
}`,
    explanation: 'Path halving flattens find paths, and union by size prevents tall trees. A component disappears only when distinct roots are joined. O(n + m α(n)) amortized time and O(n) space.',
    question: 'Why does a repeated edge not reduce the component count?',
    options: ['Repeated edges are sorted away', 'The edge endpoints must differ', 'Both endpoints already have the same root'],
    answer: 2, hint: 'Connectivity changes only when two previously separate sets are joined.',
    docs: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html#fill(int%5B%5D,int)',
  },
]
