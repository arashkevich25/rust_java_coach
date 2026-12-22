# Syntax

A React + TypeScript practice space for learning Rust and Java standard-library APIs through data structures and algorithms.

## Run locally

Requires Node.js 22.17+, npm, Rust (`rustc` on PATH), and JDK 17+ (`javac` and `java` on PATH).

```sh
npm install
npm run dev
```

In a second terminal:

```sh
npm run runner
```

The UI runs on localhost:5173 and proxies execution requests to the separately started, localhost-only runner on port 5174. `npm run preview` also proxies to this runner.

```sh
npm test       # Includes real compiler tests: requires Rust and JDK 17+
npm run lint
npm run build # Type-check and production bundle
```

## Learning workflow

- Choose Rust or Java and a Beginner, Medium, Senior, or Expert level.
- Work through 60 challenges: 30 for Rust and 30 for Java, organized by mastery level.
- Open **DSA algorithms** to browse the algorithm-first catalog across all mastery levels, with topic, level, and text filters.
- Open any task and read **Read before you start**, above its prompt and editor. Each task links its official reference and curated language/API concept documentation; links open in a new tab without revealing the solution.
- Write an implementation, use hints, and compare with the reference solution.
- Confirm that you trust your code, then choose **Run code** to compile and run example and edge-case checks.
- Read compiler errors, stdout/stderr (including `println!` / `System.out.println`), test results, exit codes, and timings in the execution log. Cancel a run or clear the log as needed.
- Pass the API checkpoint and confirm your edge-case review to mark a challenge complete.
- Use My progress to revisit exercises, or API reference to explore official documentation.

## Rust roadmap practice

The Rust track is informed by the topics on the [roadmap.sh Rust roadmap](https://roadmap.sh/rust), reviewed on 2026-12-17. All exercise prompts, solutions, examples, and checks are original. The four mastery levels are this app's learning sequence, not official roadmap stages.

The roadmap-based core has six Rust challenges per level, including the original eight exercises. The additional paired DSA tasks bring the Rust totals to 7 Beginner, 8 Medium, 8 Senior, and 7 Expert:

| Level | New exercises | Roadmap concepts |
| --- | --- | --- |
| Beginner | First matching index; prefix sums; Unicode palindrome; moving zeroes in place | Control flow, numeric types, strings/chars, mutable borrowing and slices |
| Medium | Typed postfix evaluator; checked parsing and summation; generic sort/dedup; borrowed longest word | Enums/matching, Result/custom errors, trait bounds, lifetimes |
| Senior | Ordered-set range query; rolling-window struct; Rc tree traversal; lazy prefix iterator | BTreeSet, structs/impl, shared ownership, traits and associated types |
| Expert | Scoped parallel sum; Arc/Mutex maximum; channel-based merge; macro-generated LCS table | Scoped threads, synchronization, message passing, declarative macros and DP |

Every Rust challenge displays its roadmap topics; topic names are searchable alongside APIs within the selected level. Each task includes a runnable standard-library-only reference solution, API checkpoint, and example/edge-case checks. Existing task IDs, saved progress, and the original Java exercises are retained.

This is a DSA-focused selection, not complete coverage of the roadmap. Toolchain setup, Cargo/crate publishing, ecosystem frameworks, networking, async runtimes, procedural macros, variance, and other non-DSA topics are not presented as completed skills.

## Java roadmap practice

The Java track is informed by the [roadmap.sh Java roadmap](https://roadmap.sh/java), reviewed on 2026-12-17. All prompts, examples, solutions, and executable checks are original. As with Rust, the four mastery levels are curated for this app, not official roadmap stages.

Sixteen additional tasks bring Java to 30 challenges: 7 Beginner, 8 Medium, 8 Senior, and 7 Expert. The original 14 Java task IDs, drafts, and completion records remain valid.

| Level | Added DSA exercises | Roadmap concepts |
| --- | --- | --- |
| Beginner | First matching position; wide prefix sums; Unicode palindrome; stable zero compaction | Arrays, loops, type casting, strings, optionals, pass-by-value semantics |
| Medium | Typed postfix evaluator; checked parsing/sum; generic ordered deduplication; longest-word stream reduction | Enums, records, exceptions, generic collections, interfaces, Stream API |
| Senior | Inclusive ordered-set range query; encapsulated rolling sum; iterative tree DFS; lazy prefix iterator | Sets, encapsulation, queues/stacks, records, iterators and interfaces |
| Expert | Future-based parallel sum; atomic shared maximum; composed asynchronous sort/merge; Unicode LCS | Threads, Java Memory Model, lambda expressions, functional composition, multidimensional arrays |

Every Java task displays searchable roadmap topics. The learning path searches within the selected language and level; the DSA catalog defaults to all levels. Tasks include API checkpoints, hints, reference solutions, complexity explanations, and native example/edge-case checks.

All Java solutions use only Java 17 standard-library APIs. Owned executors are released in `finally`, and checked interruption/task failures propagate to the execution log. Output checks alone cannot prove the required algorithm strategy, synchronization, or resource-cleanup behavior; review these when comparing your implementation.

This is not full roadmap coverage: Maven/Gradle, framework development, database access, networking, file operations, and Java 21+ virtual threads are not represented as completed skills. No additional JDK requirement or external runtime dependency has been introduced.

The new tasks are in [src/java-roadmap.ts](./src/java-roadmap.ts), with native checks in [server/java-roadmap-harness.ts](./server/java-roadmap-harness.ts).

## DSA algorithm catalog

The **DSA algorithms** navigation item and learning-path shortcut open an algorithm-first catalog, independently of the currently selected learning-path level. Choose Rust or Java, search for an algorithm or API, and optionally filter by topic or mastery level.

The catalog contains 21 algorithm lessons: linear scanning, binary search, two sum, frequency counting, two-pointer compaction, prefix sums, sliding windows, stack-based parsing, merge sort, interval merging, heap-based top-k, DFS, BFS, Dijkstra, union-find, minimum coin change, LCS, Unicode palindromes, ordered deduplication, ordered-set range queries, and merging independently sorted chunks. Each algorithm has exercises in both languages; implementations and APIs differ by track.

Core paired Rust/Java implementations include binary search, two sum, longest-distinct-substring sliding window, merge sort, minimum coin change, and union-find. Binary search, merge sort, dynamic programming, and union-find require implementing the algorithm rather than delegating to a library routine. Prompts state time/space targets and precise edge cases, including duplicates, wide arithmetic, Unicode scalar/code-point positions, unreachable states, and invalid graph vertices.

Every catalog lesson shows algorithm steps and time/space complexity, links to runnable exercises, and shows completion. Opening a linked task includes the same algorithm guide alongside its language API practice. Output tests do not enforce a particular implementation strategy or prove asymptotic complexity; review these requirements when comparing your code.

Catalog definitions are in `src/algorithms.ts`, paired tasks in `src/dsa-exercises.ts`, and their executable checks in `server/dsa-harness.ts`.

## Local execution

Code runs directly on your computer, **without Docker or a sandbox**, with the runner user's filesystem and network permissions. Only run code you trust. Do not expose this service publicly or use it for untrusted/multi-user submissions. The explicit trust checkbox is a reminder, not a security boundary.

Keep the starter function/class signature. The runner supplies a Rust test module or a Java `Runner` class; no `main` method is needed. It uses `rustc --edition=2021 --test` or `javac --release 17 -encoding UTF-8` followed by `java -ea`. Java checks support methods declaring checked exceptions. Standard-library code only; Cargo/Maven dependencies and stdin are not supported. Use `println!` or `System.out.println` for debugging output.

Stdout and stderr are buffered separately until a newline or the end of that stream, so one stream cannot interrupt a partial line from the other. Completed lines appear live. Ordering across the two streams is not guaranteed; Rust's `dbg!` writes to stderr, while `println!` writes to stdout.

Each run gets a private temporary directory, removed after completion. Compilation has a 20-second wall-clock limit, tests 5 seconds, and output is capped at 32 KiB per phase. On macOS/Linux, cancellation and timeouts terminate the process group. These limits are convenience controls, **not isolation**: native code can still access files, the network, or start detached processes. Windows stops the direct child only.

The API accepts one run at a time, validates same-origin localhost requests and explicit trust, limits request bodies to 64 KiB, and starts fixed compiler commands without shell interpolation. The last five execution logs are held only while the challenge is open. They are not persisted or sent to external services. Compiler/runtime failures are displayed in the log.

Passing the included checks is not a proof of correctness; challenge completion remains self-reviewed.

Drafts and completion are stored in this browser's localStorage, without accounts. Progress is shared across tabs on the same origin only when reloaded; simultaneous edits in separate tabs are not merged. Storage failures are displayed in the UI. Clearing browser data removes progress.

Exercise content lives in `src/curriculum.ts`. Task-specific prerequisite reading is curated in [src/preparation.ts](./src/preparation.ts) and reuses each task's official reference URL. Tests require reading coverage for every current task. The interface is responsive and supports keyboard navigation, native modal focus handling, and reduced visual clutter. Fonts load from Google Fonts with system fallbacks.
