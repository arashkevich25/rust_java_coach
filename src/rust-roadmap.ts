import type { Exercise } from './curriculum'

export const rustRoadmapUrl = 'https://roadmap.sh/rust'

export const rustRoadmapExercises: Exercise[] = [
  {
    id: 'rust-find-index',
    language: 'Rust',
    level: 'Beginner',
    title: 'Find the first matching position',
    category: 'Control flow & arrays',
    roadmapTopics: ['Language Basics', 'Control Flow and Constructs', 'Array'],
    description: 'Walk a borrowed slice and return the first index that matches.',
    apis: ['enumerate()', 'Option', 'Some / None'],
    minutes: 10,
    prompt: 'Return the index of the first occurrence of target in values, or None if absent. Borrow the input without changing it. Practice a for loop with enumerate(); do not sort the slice.',
    example: '[4, 7, 4], target = 4 → Some(0)\n[], target = 1 → None',
    starter: `fn find_index(values: &[i32], target: i32) -> Option<usize> {
    todo!()
}`,
    solution: `fn find_index(values: &[i32], target: i32) -> Option<usize> {
    for (index, &value) in values.iter().enumerate() {
        if value == target {
            return Some(index);
        }
    }
    None
}`,
    explanation: 'enumerate() pairs each borrowed element with its zero-based index. An early return preserves the first match. O(n) time and O(1) extra space.',
    question: 'What does enumerate() add to each iterator item?',
    options: ['A zero-based usize index', 'An owned copy of the collection', 'A sorted rank'],
    answer: 0,
    hint: 'The loop destructures an (index, item) pair.',
    docs: 'https://doc.rust-lang.org/std/iter/trait.Iterator.html#method.enumerate',
  },
  {
    id: 'rust-prefix-sums',
    language: 'Rust',
    level: 'Beginner',
    title: 'Build running totals',
    category: 'Mutability & numeric types',
    roadmapTopics: ['Variables, DataTypes and Constants', 'Integers', 'Vector'],
    description: 'Accumulate prefix sums while widening integers before addition.',
    apis: ['Vec::with_capacity()', 'i64::from()', 'push()'],
    minutes: 15,
    prompt: 'Return one i64 prefix sum per input element. Convert each i32 before adding, so two i32::MAX values do not overflow i32. Empty input returns an empty vector. Assume every prefix fits in i64.',
    example: '[3, -1, 4] → [3, 2, 6]\n[2147483647, 1] → [2147483647, 2147483648]',
    starter: `fn prefix_sums(values: &[i32]) -> Vec<i64> {
    todo!()
}`,
    solution: `fn prefix_sums(values: &[i32]) -> Vec<i64> {
    let mut result = Vec::with_capacity(values.len());
    let mut total = 0i64;
    for &value in values {
        total += i64::from(value);
        result.push(total);
    }
    result
}`,
    explanation: 'with_capacity reserves space without changing the vector length. Widening each value before addition avoids i32 overflow. O(n) time and O(n) output space.',
    question: 'What is the length of Vec::<i64>::with_capacity(8) immediately after construction?',
    options: ['8', '0', 'It depends on the allocator'],
    answer: 1,
    hint: 'Reserved capacity and initialized elements are different things.',
    docs: 'https://doc.rust-lang.org/std/vec/struct.Vec.html#method.with_capacity',
  },
  {
    id: 'rust-palindrome',
    language: 'Rust',
    level: 'Beginner',
    title: 'Read a Unicode sequence both ways',
    category: 'Strings & characters',
    roadmapTopics: ['String', 'Character'],
    description: 'Check palindromes by characters instead of indexing UTF-8 bytes.',
    apis: ['str::chars()', 'rev()', 'Iterator::eq()'],
    minutes: 15,
    prompt: 'Return whether text is a palindrome by Unicode scalar values (Rust chars), not bytes or grapheme clusters. Case, punctuation, and whitespace are significant. Empty text is a palindrome. Do not allocate a character vector.',
    example: '"été" → true\n"rust" → false\n"" → true',
    starter: `fn palindrome(text: &str) -> bool {
    todo!()
}`,
    solution: `fn palindrome(text: &str) -> bool {
    text.chars().eq(text.chars().rev())
}`,
    explanation: 'chars() respects UTF-8 character boundaries and supports reverse iteration. Iterator::eq compares the two sequences lazily. O(b) time for b input bytes and O(1) extra space.',
    question: 'Why is text[0] not valid Rust for a &str?',
    options: ['Strings are always empty', 'Only owned Strings can be indexed', 'A byte offset may fall inside a UTF-8 character'],
    answer: 2,
    hint: 'A single char may occupy multiple bytes.',
    docs: 'https://doc.rust-lang.org/std/primitive.str.html#method.chars',
  },
  {
    id: 'rust-move-zeroes',
    language: 'Rust',
    level: 'Beginner',
    title: 'Move zeroes without making a copy',
    category: 'Mutable borrowing & two pointers',
    roadmapTopics: ['Ownership Rules & Memory Safety', 'Borrowing, References and Slices'],
    description: 'Rearrange a borrowed slice in place with a stable two-pointer pass.',
    apis: ['&mut [i32]', 'slice::swap()', 'len()'],
    minutes: 20,
    prompt: 'Move every zero to the end of values, preserving the relative order of nonzero values. Modify the slice in place in O(n) time with O(1) extra space. The caller retains ownership.',
    example: '[0, 3, 0, 1, 2] → [3, 1, 2, 0, 0]\n[] → []',
    starter: `fn move_zeroes(values: &mut [i32]) {
    todo!()
}`,
    solution: `fn move_zeroes(values: &mut [i32]) {
    let mut write = 0;
    for read in 0..values.len() {
        if values[read] != 0 {
            values.swap(write, read);
            write += 1;
        }
    }
}`,
    explanation: 'The write pointer identifies the next nonzero slot. swap() handles indexed mutation through one exclusive slice borrow. No collection is moved or cloned.',
    question: 'Does accepting &mut [i32] transfer ownership of the caller’s vector?',
    options: ['No; it grants temporary exclusive access to its elements', 'Yes; the vector is consumed', 'No; but all elements must implement Clone'],
    answer: 0,
    hint: 'A mutable reference is a borrow, not an owned Vec.',
    docs: 'https://doc.rust-lang.org/std/primitive.slice.html#method.swap',
  },
  {
    id: 'rust-expression',
    language: 'Rust',
    level: 'Medium',
    title: 'Evaluate a typed postfix expression',
    category: 'Enums & pattern matching',
    roadmapTopics: ['Enums', 'Pattern Matching & Destructuring', 'Stack'],
    description: 'Represent instructions with an enum and interpret them with a stack.',
    apis: ['match', 'Option::?', 'checked_add()', 'checked_mul()'],
    minutes: 25,
    prompt: 'Implement evaluate for postfix tokens. Number pushes an i32; Add and Multiply pop two operands and push their result. Return None for missing operands, overflow, or a final stack length other than one. Empty input is invalid. Keep the Token enum.',
    example: '[Number(2), Number(3), Add, Number(4), Multiply] → Some(20)\n[Number(1), Add] → None',
    starter: `enum Token {
    Number(i32),
    Add,
    Multiply,
}

fn evaluate(tokens: &[Token]) -> Option<i32> {
    todo!()
}`,
    solution: `enum Token {
    Number(i32),
    Add,
    Multiply,
}

fn evaluate(tokens: &[Token]) -> Option<i32> {
    let mut stack = Vec::new();
    for token in tokens {
        match token {
            Token::Number(value) => stack.push(*value),
            Token::Add | Token::Multiply => {
                let right: i32 = stack.pop()?;
                let left: i32 = stack.pop()?;
                let value = match token {
                    Token::Add => left.checked_add(right)?,
                    Token::Multiply => left.checked_mul(right)?,
                    Token::Number(_) => unreachable!(),
                };
                stack.push(value);
            }
        }
    }
    if stack.len() == 1 { stack.pop() } else { None }
}`,
    explanation: 'Matching a borrowed enum borrows its payload. The ? operator on Option propagates missing operands and checked-arithmetic failures. O(n) time and O(n) stack space.',
    question: 'What does ? do when stack.pop() returns None in this function?',
    options: ['It panics', 'It returns None from evaluate', 'It pushes zero'],
    answer: 1,
    hint: 'The enclosing function also returns Option.',
    docs: 'https://doc.rust-lang.org/std/option/index.html#the-question-mark-operator-',
  },
  {
    id: 'rust-parse-sum',
    language: 'Rust',
    level: 'Medium',
    title: 'Parse numbers without hiding failures',
    category: 'Results & custom errors',
    roadmapTopics: ['Error Handling', 'Propagating Errors and `?` Operator', 'Custom Error Types and Traits'],
    description: 'Compute a checked sum while distinguishing invalid tokens from overflow.',
    apis: ['parse::<i32>()', 'map_err()', 'ok_or()', 'Result'],
    minutes: 25,
    prompt: 'Sum whitespace-separated i32 integers. Return SumError::InvalidToken for a token that cannot be parsed as i32 (including an out-of-range literal), or SumError::Overflow when a running i32 sum overflows. Stop at the first error from left to right. Empty input returns Ok(0). Keep the error enum and its derives.',
    example: '"3 -1 4" → Ok(6)\n"3 nope" → Err(InvalidToken)\n"2147483647 1" → Err(Overflow)',
    starter: `#[derive(Debug, PartialEq, Eq)]
enum SumError {
    InvalidToken,
    Overflow,
}

fn parse_sum(text: &str) -> Result<i32, SumError> {
    todo!()
}`,
    solution: `#[derive(Debug, PartialEq, Eq)]
enum SumError {
    InvalidToken,
    Overflow,
}

fn parse_sum(text: &str) -> Result<i32, SumError> {
    let mut sum = 0i32;
    for token in text.split_whitespace() {
        let value = token.parse::<i32>().map_err(|_| SumError::InvalidToken)?;
        sum = sum.checked_add(value).ok_or(SumError::Overflow)?;
    }
    Ok(sum)
}`,
    explanation: 'map_err converts a parse error into the domain error. ok_or converts checked_add’s Option into a Result. ? propagates both without silently skipping bad input. O(n) time in input length.',
    question: 'Which operation converts an Option<T> into a Result<T, E>?',
    options: ['map_err()', 'unwrap()', 'ok_or(error)'],
    answer: 2,
    hint: 'A missing value needs an explicit error value.',
    docs: 'https://doc.rust-lang.org/std/option/enum.Option.html#method.ok_or',
  },
  {
    id: 'rust-generic-dedup',
    language: 'Rust',
    level: 'Medium',
    title: 'Sort and deduplicate any ordered type',
    category: 'Generics & trait bounds',
    roadmapTopics: ['Traits & Generics', 'Trait Bounds and Associated Types', 'Vector'],
    description: 'Write one collection algorithm that works for integers and owned strings.',
    apis: ['T: Ord', 'Vec::sort()', 'Vec::dedup()'],
    minutes: 20,
    prompt: 'Consume a Vec<T> and return its distinct values in ascending order. Require only T: Ord, not Copy or Clone. Empty input remains empty. Use sort followed by dedup; dedup alone removes only adjacent duplicates.',
    example: '[3, 1, 3, 2] → [1, 2, 3]\n["pear", "apple", "pear"] → ["apple", "pear"]',
    starter: `fn unique_sorted<T: Ord>(mut values: Vec<T>) -> Vec<T> {
    todo!()
}`,
    solution: `fn unique_sorted<T: Ord>(mut values: Vec<T>) -> Vec<T> {
    values.sort();
    values.dedup();
    values
}`,
    explanation: 'Ord supplies total ordering and equality. Sorting groups equal elements so dedup can remove repetitions. Ownership lets the algorithm rearrange non-Copy values. O(n log n) time; sort may use O(n) temporary space.',
    question: 'Why sort before calling Vec::dedup()?',
    options: ['dedup() removes only consecutive duplicates', 'dedup() consumes a sorted iterator', 'Ord requires every vector to stay sorted'],
    answer: 0,
    hint: 'Think about [1, 2, 1] with no sorting step.',
    docs: 'https://doc.rust-lang.org/std/vec/struct.Vec.html#method.dedup',
  },
  {
    id: 'rust-longest-word',
    language: 'Rust',
    level: 'Medium',
    title: 'Return the longest word without cloning',
    category: 'Lifetimes & borrowed strings',
    roadmapTopics: ['Lifetimes & Borrow Checker', 'Explicit Lifetime Annotations', 'String'],
    description: 'Return a slice of the input and make its lifetime relationship explicit.',
    apis: ["&'a str", 'split_whitespace()', 'chars().count()'],
    minutes: 20,
    prompt: 'Return the longest whitespace-delimited word as a borrowed slice of text. Measure length in Unicode scalar values, not bytes. On equal lengths return the first word. Return None for empty or all-whitespace input. Do not allocate owned strings.',
    example: '"learn Rust daily" → Some("learn")\n"é abc" → Some("abc")\n"  " → None',
    starter: `fn longest_word<'a>(text: &'a str) -> Option<&'a str> {
    todo!()
}`,
    solution: `fn longest_word<'a>(text: &'a str) -> Option<&'a str> {
    let mut best = None;
    let mut best_len = 0;
    for word in text.split_whitespace() {
        let length = word.chars().count();
        if best.is_none() || length > best_len {
            best = Some(word);
            best_len = length;
        }
    }
    best
}`,
    explanation: 'The returned &str points into text; the annotation relates their lifetimes without extending either. A strict > comparison keeps the earliest tie. O(n) time and O(1) extra space.',
    question: "What does 'a guarantee about the returned word?",
    options: ['It becomes a static string', 'It cannot outlive the borrowed input', 'It is copied onto the heap'],
    answer: 1,
    hint: 'Lifetime annotations describe relationships; they do not extend storage duration.',
    docs: 'https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html',
  },
  {
    id: 'rust-btree-range',
    language: 'Rust',
    level: 'Senior',
    title: 'Query distinct values in sorted order',
    category: 'Ordered sets & range queries',
    roadmapTopics: ['Advanced Topics', 'BTreeSet'],
    description: 'Build an ordered index and answer an inclusive range query.',
    apis: ['BTreeSet', 'range()', 'copied()'],
    minutes: 25,
    prompt: 'Return distinct input values between low and high inclusive, in ascending order. Build a BTreeSet, then use its range API. Return an empty vector if low > high, rather than passing invalid bounds to range.',
    example: '[8, 2, 5, 2, 9], low = 2, high = 8 → [2, 5, 8]\nlow = 8, high = 2 → []',
    starter: `use std::collections::BTreeSet;

fn range_values(values: &[i32], low: i32, high: i32) -> Vec<i32> {
    todo!()
}`,
    solution: `use std::collections::BTreeSet;

fn range_values(values: &[i32], low: i32, high: i32) -> Vec<i32> {
    if low > high {
        return Vec::new();
    }
    let index: BTreeSet<i32> = values.iter().copied().collect();
    index.range(low..=high).copied().collect()
}`,
    explanation: 'BTreeSet removes duplicates and maintains total order. Inclusive range bounds select only the needed portion. Building the index is O(n log n); a query is O(log u + k) for u distinct values and k matches.',
    question: 'What order does BTreeSet::range return its items in?',
    options: ['Insertion order', 'Unspecified hash order', 'Ascending key order'],
    answer: 2,
    hint: 'A B-tree is ordered, unlike a hash table.',
    docs: 'https://doc.rust-lang.org/std/collections/struct.BTreeSet.html#method.range',
  },
  {
    id: 'rust-window-struct',
    language: 'Rust',
    level: 'Senior',
    title: 'Encapsulate a rolling-window sum',
    category: 'Structs, impl & queues',
    roadmapTopics: ['Structs', 'Impl Blocks', 'Queue'],
    description: 'Keep queue state and a running total behind a small reusable API.',
    apis: ['impl', 'VecDeque::push_back()', 'pop_front()'],
    minutes: 30,
    prompt: 'Implement WindowSum::new(capacity) and push(value). Each push returns the i64 sum of the most recent capacity values, or all values so far if fewer were pushed. Capacity zero always returns 0 and retains nothing. Keep each push amortized O(1). Assume sums fit in i64.',
    example: 'capacity = 2; push(3) → 3; push(4) → 7; push(-1) → 3',
    starter: `use std::collections::VecDeque;

struct WindowSum {
    capacity: usize,
    values: VecDeque<i32>,
    total: i64,
}

impl WindowSum {
    fn new(capacity: usize) -> Self {
        todo!()
    }

    fn push(&mut self, value: i32) -> i64 {
        todo!()
    }
}`,
    solution: `use std::collections::VecDeque;

struct WindowSum {
    capacity: usize,
    values: VecDeque<i32>,
    total: i64,
}

impl WindowSum {
    fn new(capacity: usize) -> Self {
        Self { capacity, values: VecDeque::new(), total: 0 }
    }

    fn push(&mut self, value: i32) -> i64 {
        self.values.push_back(value);
        self.total += i64::from(value);
        if self.values.len() > self.capacity {
            if let Some(oldest) = self.values.pop_front() {
                self.total -= i64::from(oldest);
            }
        }
        self.total
    }
}`,
    explanation: 'The struct owns the deque and total. &mut self permits coordinated mutation without exposing internal state. Adding at the back and evicting from the front gives amortized O(1) updates and O(capacity) storage.',
    question: 'Why does push take &mut self?',
    options: ['It updates both the queue and the stored sum', 'It consumes the entire WindowSum', 'VecDeque requires shared references only'],
    answer: 0,
    hint: 'Both fields must stay consistent after an insertion and eviction.',
    docs: 'https://doc.rust-lang.org/std/collections/struct.VecDeque.html',
  },
  {
    id: 'rust-rc-tree',
    language: 'Rust',
    level: 'Senior',
    title: 'Traverse a tree with shared ownership',
    category: 'Smart pointers & tree traversal',
    roadmapTopics: ['RC', 'Ownership Rules & Memory Safety'],
    description: 'Borrow Rc-owned nodes during an iterative depth-first traversal.',
    apis: ['Rc<T>', 'Option::as_ref()', 'Vec::pop()'],
    minutes: 30,
    prompt: 'Sum the node values of an acyclic binary tree without consuming or cloning its Rc pointers. If a subtree is shared, count it at each tree position, not once per unique allocation. An absent root sums to 0. Use an explicit stack and assume the sum fits in i64.',
    example: 'root 3 with left child 2 and right child 5 → 10\nNone → 0',
    starter: `use std::rc::Rc;

struct Node {
    value: i32,
    left: Option<Rc<Node>>,
    right: Option<Rc<Node>>,
}

fn tree_sum(root: Option<&Rc<Node>>) -> i64 {
    todo!()
}`,
    solution: `use std::rc::Rc;

struct Node {
    value: i32,
    left: Option<Rc<Node>>,
    right: Option<Rc<Node>>,
}

fn tree_sum(root: Option<&Rc<Node>>) -> i64 {
    let mut stack: Vec<&Rc<Node>> = root.into_iter().collect();
    let mut total = 0i64;
    while let Some(node) = stack.pop() {
        total += i64::from(node.value);
        if let Some(left) = node.left.as_ref() {
            stack.push(left);
        }
        if let Some(right) = node.right.as_ref() {
            stack.push(right);
        }
    }
    total
}`,
    explanation: 'Rc provides single-threaded shared ownership. Borrowing each Rc keeps reference counts unchanged; deref coercion exposes Node fields. Time is O(p) for p visited tree positions, with O(h) stack space for height h.',
    question: 'Can Rc<T> be sent to another thread just because T is Send?',
    options: ['Yes; all smart pointers are Send', 'No; Rc uses a non-atomic reference count', 'Only after cloning it'],
    answer: 1,
    hint: 'Arc is the atomic reference-counted counterpart.',
    docs: 'https://doc.rust-lang.org/std/rc/struct.Rc.html',
  },
  {
    id: 'rust-prefix-iterator',
    language: 'Rust',
    level: 'Senior',
    title: 'Make prefix sums a lazy iterator',
    category: 'Traits & associated types',
    roadmapTopics: ['Traits & Generics', 'Trait Definitions & Implementations', 'Trait Bounds and Associated Types'],
    description: 'Implement Iterator so a running-sum algorithm composes with take and collect.',
    apis: ['Iterator', 'type Item', 'next()', 'take()'],
    minutes: 30,
    prompt: 'Implement PrefixSums::new and Iterator for any input iterator whose Item is i32. Yield one i64 running total for each input item and do not eagerly collect the input. Preserve the underlying iterator’s exhaustion behavior. Assume running sums fit in i64.',
    example: 'PrefixSums::new([2, -1, 4].into_iter()).collect::<Vec<_>>() → [2, 1, 5]',
    starter: `struct PrefixSums<I> {
    input: I,
    total: i64,
}

impl<I> PrefixSums<I> {
    fn new(input: I) -> Self {
        todo!()
    }
}

impl<I: Iterator<Item = i32>> Iterator for PrefixSums<I> {
    type Item = i64;

    fn next(&mut self) -> Option<Self::Item> {
        todo!()
    }
}`,
    solution: `struct PrefixSums<I> {
    input: I,
    total: i64,
}

impl<I> PrefixSums<I> {
    fn new(input: I) -> Self {
        Self { input, total: 0 }
    }
}

impl<I: Iterator<Item = i32>> Iterator for PrefixSums<I> {
    type Item = i64;

    fn next(&mut self) -> Option<Self::Item> {
        let value = self.input.next()?;
        self.total += i64::from(value);
        Some(self.total)
    }
}`,
    explanation: 'The associated type declares the output, independently of the input bound. next() advances exactly one item, so take() can bound even an infinite input. Each next call takes O(1) time and extra space.',
    question: 'What does type Item = i64 specify here?',
    options: ['The type stored in the input collection', 'The lifetime of each item', 'The type yielded by this iterator'],
    answer: 2,
    hint: 'Iterator::next returns Option<Self::Item>.',
    docs: 'https://doc.rust-lang.org/std/iter/trait.Iterator.html',
  },
  {
    id: 'rust-scoped-sum',
    language: 'Rust',
    level: 'Expert',
    title: 'Split a sum across scoped threads',
    category: 'Borrowing & parallel reduction',
    roadmapTopics: ['Concurrency & Parallelism', 'Threads, Channels and Message Passing', 'Borrowing, References and Slices'],
    description: 'Borrow disjoint halves without cloning the input or requiring static data.',
    apis: ['thread::scope()', 'split_at()', 'ScopedJoinHandle::join()'],
    minutes: 35,
    prompt: 'Sum i32 values as i64 using exactly two scoped workers, one per half of the borrowed slice. Return Err("worker panicked") if joining a worker fails. Empty input returns Ok(0). Do not clone the input. Assume all partial and final sums fit in i64; threading is for API practice, not a speed guarantee.',
    example: '[1, -2, 3, 4] → Ok(6)\n[] → Ok(0)',
    starter: `use std::thread;

fn parallel_sum(values: &[i32]) -> Result<i64, &'static str> {
    todo!()
}`,
    solution: `use std::thread;

fn parallel_sum(values: &[i32]) -> Result<i64, &'static str> {
    let (left, right) = values.split_at(values.len() / 2);
    thread::scope(|scope| {
        let left_worker = scope.spawn(|| left.iter().map(|&v| i64::from(v)).sum::<i64>());
        let right_worker = scope.spawn(|| right.iter().map(|&v| i64::from(v)).sum::<i64>());
        let left_result = left_worker.join();
        let right_result = right_worker.join();
        Ok(left_result.map_err(|_| "worker panicked")?
            + right_result.map_err(|_| "worker panicked")?)
    })
}`,
    explanation: 'Scoped threads finish before the scope exits, allowing them to borrow the input. Joining both handles before propagating errors accounts for both workers. O(n) total work, O(1) extra algorithmic storage excluding thread stacks.',
    question: 'Why can a scoped worker borrow a non-static input slice?',
    options: ['The scope guarantees its workers finish before the borrowed data expires', 'scope() converts the slice to static memory', 'Rust disables borrow checking inside threads'],
    answer: 0,
    hint: 'The scope’s lifetime bounds its worker threads.',
    docs: 'https://doc.rust-lang.org/std/thread/fn.scope.html',
  },
  {
    id: 'rust-shared-max',
    language: 'Rust',
    level: 'Expert',
    title: 'Coordinate a shared maximum',
    category: 'Arc, Mutex & reductions',
    roadmapTopics: ['Arc', 'Mutex', 'Concurrency & Parallelism'],
    description: 'Share ownership across workers while protecting a mutable reduction result.',
    apis: ['Arc::clone()', 'Mutex::lock()', 'Arc::try_unwrap()'],
    minutes: 40,
    prompt: 'Find the maximum i32 with two scoped workers and an Arc<Mutex<Option<i32>>> accumulator. Each worker computes its local maximum and locks only to combine it. Empty input returns Ok(None). Map join errors to "worker panicked", poisoned mutexes to "poisoned", and a failed final Arc::try_unwrap to "still shared".',
    example: '[-8, -2, -5] → Ok(Some(-2))\n[] → Ok(None)',
    starter: `use std::sync::{Arc, Mutex};
use std::thread;

fn shared_max(values: &[i32]) -> Result<Option<i32>, &'static str> {
    todo!()
}`,
    solution: `use std::sync::{Arc, Mutex};
use std::thread;

fn shared_max(values: &[i32]) -> Result<Option<i32>, &'static str> {
    let best = Arc::new(Mutex::new(None::<i32>));
    let (left, right) = values.split_at(values.len() / 2);
    thread::scope(|scope| {
        let mut handles = Vec::new();
        for chunk in [left, right] {
            let best = Arc::clone(&best);
            handles.push(scope.spawn(move || -> Result<(), &'static str> {
                if let Some(local) = chunk.iter().max().copied() {
                    let mut guard = best.lock().map_err(|_| "poisoned")?;
                    *guard = Some(guard.map_or(local, |current| current.max(local)));
                }
                Ok(())
            }));
        }
        let results: Vec<_> = handles.into_iter().map(|h| h.join()).collect();
        for result in results {
            result.map_err(|_| "worker panicked")??;
        }
        Ok::<(), &'static str>(())
    })?;
    Arc::try_unwrap(best).map_err(|_| "still shared")?
        .into_inner().map_err(|_| "poisoned")
}`,
    explanation: 'Arc protects ownership counts, not the inner value; Mutex provides exclusive mutation. The scoped workers drop their Arc clones before try_unwrap recovers ownership. Total work is O(n), with two bounded workers and constant-size shared state.',
    question: 'Does Arc alone make mutation of its inner value thread-safe?',
    options: ['Yes; it locks the value on every access', 'No; use synchronization such as Mutex for shared mutation', 'Only when Arc is cloned twice'],
    answer: 1,
    hint: 'Atomic reference counting and synchronization of data are separate responsibilities.',
    docs: 'https://doc.rust-lang.org/std/sync/struct.Arc.html',
  },
  {
    id: 'rust-channel-merge',
    language: 'Rust',
    level: 'Expert',
    title: 'Merge results from channel workers',
    category: 'Channels & merge algorithms',
    roadmapTopics: ['Channels', 'Threads, Channels and Message Passing', 'Ownership Rules & Memory Safety'],
    description: 'Move independently sorted chunks through a channel and merge them linearly.',
    apis: ['mpsc::channel()', 'Sender::send()', 'Receiver::into_iter()', 'peekable()'],
    minutes: 45,
    prompt: 'Sort two owned vectors in two worker threads, send each sorted vector through one channel, then merge the received sorted chunks in O(n + m) time after sorting. Retain duplicates and do not assume message arrival order. Return errors "receiver closed", "worker panicked", or "missing chunk" as appropriate. Drop the original sender so iteration terminates.',
    example: 'left = [4, 1], right = [3, 1] → Ok([1, 1, 3, 4])',
    starter: `use std::{sync::mpsc, thread};

fn channel_merge(left: Vec<i32>, right: Vec<i32>) -> Result<Vec<i32>, &'static str> {
    todo!()
}`,
    solution: `use std::{sync::mpsc, thread};

fn channel_merge(left: Vec<i32>, right: Vec<i32>) -> Result<Vec<i32>, &'static str> {
    let (sender, receiver) = mpsc::channel();
    let mut handles = Vec::new();
    for mut chunk in [left, right] {
        let sender = sender.clone();
        handles.push(thread::spawn(move || {
            chunk.sort_unstable();
            sender.send(chunk).map_err(|_| "receiver closed")
        }));
    }
    drop(sender);
    let chunks: Vec<Vec<i32>> = receiver.into_iter().collect();
    let results: Vec<_> = handles.into_iter().map(|h| h.join()).collect();
    for result in results {
        result.map_err(|_| "worker panicked")??;
    }
    let mut chunks = chunks.into_iter();
    let mut left = chunks.next().ok_or("missing chunk")?.into_iter().peekable();
    let mut right = chunks.next().ok_or("missing chunk")?.into_iter().peekable();
    let mut merged = Vec::new();
    while let (Some(a), Some(b)) = (left.peek(), right.peek()) {
        let value = if a <= b {
            left.next().expect("peeked left item")
        } else {
            right.next().expect("peeked right item")
        };
        merged.push(value);
    }
    merged.extend(left);
    merged.extend(right);
    Ok(merged)
}`,
    explanation: 'Sending transfers ownership of each Vec. Dropping every sender lets the receiver terminate; message order does not matter because either sorted chunk can be the left merge input. Sorting costs O(n log n + m log m); merging takes O(n + m) time and output space.',
    question: 'Why drop the original sender before collecting receiver.into_iter()?',
    options: ['It sorts the messages', 'It cancels the worker threads', 'The receiver stops only after every sender is dropped and queued messages are drained'],
    answer: 2,
    hint: 'An idle but still-owned sender keeps the channel open.',
    docs: 'https://doc.rust-lang.org/std/sync/mpsc/index.html',
  },
  {
    id: 'rust-macro-lcs',
    language: 'Rust',
    level: 'Expert',
    title: 'Build a dynamic-programming table with a macro',
    category: 'Declarative macros & dynamic programming',
    roadmapTopics: ['Macros & Metaprogramming', 'Declarative Macros with macro_rules!'],
    description: 'Create a reusable table macro, then compute a longest common subsequence.',
    apis: ['macro_rules!', '$value:expr', 'vec!', 'usize::max()'],
    minutes: 40,
    prompt: 'Implement table!(rows, cols, value) to construct a Vec<Vec<usize>> with independent rows and evaluate each argument once. Use it in lcs_len to find the length of a longest common subsequence of two byte slices. Empty inputs have LCS length zero. Use O(n*m) time and table space; inputs are small enough for this allocation.',
    example: 'b"abcde", b"ace" → 3\nb"", b"abc" → 0',
    starter: `macro_rules! table {
    ($rows:expr, $cols:expr, $value:expr) => {
        todo!()
    };
}

fn lcs_len(left: &[u8], right: &[u8]) -> usize {
    todo!()
}`,
    solution: `macro_rules! table {
    ($rows:expr, $cols:expr, $value:expr) => {{
        let (rows, cols, value) = ($rows, $cols, $value);
        vec![vec![value; cols]; rows]
    }};
}

fn lcs_len(left: &[u8], right: &[u8]) -> usize {
    let mut dp = table!(left.len() + 1, right.len() + 1, 0usize);
    for i in 0..left.len() {
        for j in 0..right.len() {
            dp[i + 1][j + 1] = if left[i] == right[j] {
                dp[i][j] + 1
            } else {
                dp[i][j + 1].max(dp[i + 1][j])
            };
        }
    }
    dp[left.len()][right.len()]
}`,
    explanation: 'expr fragments accept expressions as macro arguments. The block binds them once, and cloning a Vec row produces independent backing storage. The extra zero row and column simplify the DP boundary cases. Work and storage are O((n + 1)(m + 1)).',
    question: 'What does $value:expr match in macro_rules!?',
    options: ['A Rust expression', 'Only an identifier', 'Only a string literal'],
    answer: 0,
    hint: 'Calls, literals, and blocks can all appear in an expression position.',
    docs: 'https://doc.rust-lang.org/book/ch20-05-macros.html',
  },
]
