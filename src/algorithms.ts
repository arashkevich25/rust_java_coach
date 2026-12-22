import type { Exercise, Level } from './curriculum'

export interface Algorithm {
  id: string
  name: string
  category: string
  summary: string
  steps: string[]
  time: string
  space: string
  exerciseIds: string[]
}

export const algorithms: Algorithm[] = [
  {
    id: 'linear-scan', name: 'Linear scan', category: 'Searching',
    summary: 'Inspect each element once to find a position or reduce the input to a result.',
    steps: ['Walk through the input in order, splitting disjoint ranges for parallel reductions.', 'Update the running result or stop on the first match.', 'Handle empty input and expected errors explicitly.'],
    time: 'O(n) element visits; see each task for API costs', space: 'O(1) retained auxiliary state with fixed workers',
    exerciseIds: ['rust-max', 'rust-find-index', 'java-max', 'java-find-index', 'java-checked-sum', 'java-longest-word', 'java-parallel-sum', 'java-atomic-maximum'],
  },
  {
    id: 'binary-search', name: 'Binary search', category: 'Searching',
    summary: 'Find the first occurrence in a sorted array by repeatedly halving a candidate interval.',
    steps: ['Start with the half-open interval [left, right).', 'Inspect the midpoint; discard the left half only when its value is smaller than the target.', 'Otherwise retain the midpoint as a possible first occurrence.', 'Check the final boundary for equality.'],
    time: 'O(log n)', space: 'O(1)',
    exerciseIds: ['rust-binary-search', 'java-binary-search'],
  },
  {
    id: 'two-sum', name: 'Two sum', category: 'Hashing',
    summary: 'Find two distinct indices whose values add to a target without checking every pair.',
    steps: ['Visit second indices from left to right.', 'Look up target minus the current value among earlier values.', 'Return a pair when a complement exists.', 'Remember only the earliest index for each value.'],
    time: 'Expected O(n)', space: 'O(u), u distinct values',
    exerciseIds: ['rust-two-sum', 'java-two-sum'],
  },
  {
    id: 'frequency-counting', name: 'Frequency counting', category: 'Hashing',
    summary: 'Build a histogram of repeated values with a hash map.',
    steps: ['Create an empty count map.', 'For each value, insert a zero count if needed.', 'Increment the count and return the map.'],
    time: 'Expected O(n)', space: 'O(u), u distinct values',
    exerciseIds: ['rust-frequency', 'java-frequency'],
  },
  {
    id: 'two-pointers', name: 'Two-pointer compaction', category: 'Arrays',
    summary: 'Compact nonzero elements in place while preserving their relative order.',
    steps: ['Maintain a read index and the next output index.', 'When the read value is nonzero, swap it into the output position.', 'Advance the output index only for retained values.'],
    time: 'O(n)', space: 'O(1)',
    exerciseIds: ['rust-move-zeroes', 'java-move-zeroes'],
  },
  {
    id: 'prefix-sums', name: 'Prefix sums', category: 'Arrays',
    summary: 'Precompute or lazily yield cumulative sums in a single pass.',
    steps: ['Initialize a wide running total to zero.', 'Add each input element to the total.', 'Emit the updated total for each position.'],
    time: 'O(n) total', space: 'O(n) output; O(1) iterator state',
    exerciseIds: ['rust-prefix-sums', 'rust-prefix-iterator', 'java-prefix-sums', 'java-prefix-iterator'],
  },
  {
    id: 'sliding-window', name: 'Sliding window', category: 'Strings & sequences',
    summary: 'Maintain incremental state for a contiguous window instead of rescanning every candidate.',
    steps: ['Extend the right boundary by one element.', 'Update the window state.', 'Move the left boundary or evict old elements to restore the invariant.', 'Record the best length or current aggregate.'],
    time: 'O(n) total', space: 'O(u) for distinct-character tracking; O(k) for a size-k queue',
    exerciseIds: ['rust-longest-unique', 'java-longest-unique', 'rust-window-struct', 'java-window-class'],
  },
  {
    id: 'stack-parsing', name: 'Stack-based parsing', category: 'Stacks',
    summary: 'Use last-in-first-out state to match nesting or evaluate postfix expressions.',
    steps: ['Read one bracket or token at a time.', 'Push an expected bracket or operand.', 'For a closing bracket or operator, pop and validate the necessary state.', 'Check the final stack shape.'],
    time: 'O(n)', space: 'O(n)',
    exerciseIds: ['rust-brackets', 'java-brackets', 'rust-expression', 'java-postfix'],
  },
  {
    id: 'merge-sort', name: 'Merge sort', category: 'Sorting',
    summary: 'Implement divide-and-conquer sorting, rather than calling a library sorting function.',
    steps: ['Stop when a partition contains at most one element.', 'Recursively sort the two halves.', 'Merge the sorted halves with two read pointers.', 'Append the remaining suffix when one half is exhausted.'],
    time: 'O(n log n)', space: 'O(n) peak auxiliary storage plus O(log n) call stack',
    exerciseIds: ['rust-merge-sort', 'java-merge-sort'],
  },
  {
    id: 'merge-intervals', name: 'Merge intervals', category: 'Sorting',
    summary: 'Sort ranges by start, then coalesce overlaps in one sweep.',
    steps: ['Sort intervals by their start positions.', 'Compare each range with the last output range.', 'Extend an overlapping range; otherwise append a new range.'],
    time: 'O(n log n)', space: 'O(n) output and sort-dependent workspace',
    exerciseIds: ['rust-intervals', 'java-intervals'],
  },
  {
    id: 'top-k', name: 'Top-k with a heap', category: 'Heaps',
    summary: 'Retain the k largest values in a bounded min-heap.',
    steps: ['Reject an invalid k.', 'Insert each value into a min-heap.', 'Remove the minimum whenever more than k values are retained.', 'The final heap minimum is the kth largest.'],
    time: 'O(n log(k + 1))', space: 'O(k)',
    exerciseIds: ['rust-heap', 'java-heap'],
  },
  {
    id: 'dfs', name: 'Depth-first search', category: 'Trees & graphs',
    summary: 'Use an explicit stack to traverse a tree and aggregate node values.',
    steps: ['Push the root when present.', 'Pop a node and process its value.', 'Push its children and repeat until the stack is empty.'],
    time: 'O(p), p visited tree positions', space: 'O(h), h tree height',
    exerciseIds: ['rust-rc-tree', 'java-tree-dfs'],
  },
  {
    id: 'bfs', name: 'Breadth-first search (BFS)', category: 'Trees & graphs',
    summary: 'Explore an unweighted graph by layers to find the shortest number of edges.',
    steps: ['Enqueue the start with distance zero and mark it visited.', 'Dequeue from the front.', 'Enqueue unseen neighbors with distance plus one.', 'Stop at the goal, or report it unreachable after the queue empties.'],
    time: 'O(V + E)', space: 'O(V)',
    exerciseIds: ['rust-bfs', 'java-bfs'],
  },
  {
    id: 'dijkstra', name: 'Dijkstra shortest paths', category: 'Trees & graphs',
    summary: 'Find shortest distances in a graph with nonnegative edge weights using a priority queue.',
    steps: ['Set the start distance to zero and all others to infinity.', 'Pop the smallest known cost.', 'Skip stale queue entries.', 'Relax outgoing edges and enqueue improved distances.'],
    time: 'O((V + E) log(V + E)) with lazy queue entries', space: 'O(V + E)',
    exerciseIds: ['rust-dijkstra', 'java-dijkstra'],
  },
  {
    id: 'union-find', name: 'Union-find (disjoint sets)', category: 'Trees & graphs',
    summary: 'Count connected components with path compression and union by size.',
    steps: ['Start with each vertex as its own component.', 'Find each endpoint’s root, compressing parent paths.', 'Join different roots by attaching the smaller tree to the larger one.', 'Decrement the component count only when a union changes connectivity.'],
    time: 'O(n + m α(n)) amortized for n vertices and m edges', space: 'O(n)',
    exerciseIds: ['rust-union-find', 'java-union-find'],
  },
  {
    id: 'coin-change', name: 'Coin change: minimum coins', category: 'Dynamic programming',
    summary: 'Use a bottom-up recurrence to find the fewest coins needed for an exact amount.',
    steps: ['Set dp[0] to zero and other states to an unreachable sentinel.', 'For each amount, try every positive denomination that fits.', 'Relax dp[value] using dp[value - coin] + 1.', 'Translate the final sentinel into an unreachable result.'],
    time: 'O(A × c), amount A and c denominations', space: 'O(A)',
    exerciseIds: ['rust-coin-change', 'java-coin-change'],
  },
  {
    id: 'lcs', name: 'Longest common subsequence', category: 'Dynamic programming',
    summary: 'Compare prefixes of two sequences using a two-dimensional DP table.',
    steps: ['Create an extra zero row and column for empty prefixes.', 'For matching elements, extend the diagonal value by one.', 'Otherwise keep the best value from the top or left.', 'Read the final table cell.'],
    time: 'O((n + 1)(m + 1))', space: 'O((n + 1)(m + 1))',
    exerciseIds: ['rust-macro-lcs', 'java-lcs'],
  },
  {
    id: 'palindrome', name: 'Unicode palindrome', category: 'Strings & sequences',
    summary: 'Compare symmetric Unicode values without splitting multi-unit characters.',
    steps: ['Read Unicode scalar values or code points, not encoded bytes or UTF-16 halves.', 'Walk from both ends, comparing symmetric values.', 'Reject a mismatch; otherwise accept when the two walks meet.'],
    time: 'O(b), b encoded input units', space: 'O(n) Java code-point array; O(1) Rust iterator state',
    exerciseIds: ['rust-palindrome', 'java-palindrome'],
  },
  {
    id: 'sort-dedup', name: 'Ordered deduplication', category: 'Sorting',
    summary: 'Use a total ordering to produce ascending distinct values of a generic type.',
    steps: ['Require an ordering contract for the element type.', 'Sort then remove adjacent duplicates, or insert into an ordered set.', 'Return the ascending distinct sequence, respecting the task ownership contract.'],
    time: 'O(n log(n + 1))', space: 'O(n) output or sorting workspace',
    exerciseIds: ['rust-generic-dedup', 'java-generic-dedup'],
  },
  {
    id: 'ordered-range', name: 'Ordered-set range query', category: 'Searching',
    summary: 'Index distinct values in a balanced search tree and query an inclusive range.',
    steps: ['Return an empty result for reversed bounds.', 'Build an ordered set from the input.', 'Select both inclusive endpoints without adding one to the upper bound.', 'Collect the range into an independent result.'],
    time: 'O(n log(n + 1)) build; O(log(n + 1) + k) query', space: 'O(n + k), k returned values',
    exerciseIds: ['rust-btree-range', 'java-ordered-range'],
  },
  {
    id: 'merge-chunks', name: 'Merge independently sorted chunks', category: 'Sorting',
    summary: 'Sort two chunks concurrently, then merge their results with two read pointers.',
    steps: ['Sort each input chunk in an independent worker, copying when required.', 'Wait for both results and propagate worker failures.', 'Take the smaller next value from either sorted chunk, retaining duplicates.', 'Append the remaining suffix and release owned workers.'],
    time: 'O(n log(n + 1) + m log(m + 1) + n + m) total work', space: 'O(n + m)',
    exerciseIds: ['rust-channel-merge', 'java-future-merge'],
  },
]

export function getAlgorithm(exerciseId: string) {
  return algorithms.find(algorithm => algorithm.exerciseIds.includes(exerciseId))
}

export function filterAlgorithms(
  exercises: Exercise[],
  query = '',
  category = 'All',
  level: Level | 'All' = 'All',
) {
  const search = query.trim().toLowerCase()
  return algorithms
    .map(algorithm => ({
      algorithm,
      exercises: exercises.filter(exercise =>
        algorithm.exerciseIds.includes(exercise.id) &&
        (level === 'All' || exercise.level === level)),
    }))
    .filter(({ algorithm, exercises: tasks }) =>
      tasks.length > 0 &&
      (category === 'All' || algorithm.category === category) &&
      [algorithm.name, algorithm.category, algorithm.summary,
        ...tasks.flatMap(exercise => [exercise.title, ...exercise.apis])]
        .join(' ').toLowerCase().includes(search))
}

