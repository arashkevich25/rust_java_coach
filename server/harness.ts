import type { Exercise } from '../src/curriculum.ts'
import { rustDsaTests, javaDsaTests } from './dsa-harness.ts'
import { javaRoadmapTests } from './java-roadmap-harness.ts'

export interface TestCase { name: string; body: string }

const rust: Record<string, TestCase[]> = {
  ...rustDsaTests,
  'rust-max': [
    { name: 'maximum_value', body: 'assert_eq!(maximum(&[3,9,2,7]), Some(9));' },
    { name: 'empty_input', body: 'assert_eq!(maximum(&[]), None);' },
    { name: 'negative_values', body: 'assert_eq!(maximum(&[-9,-2,-7]), Some(-2));' },
  ],
  'rust-reverse': [
    { name: 'reverse_sequence', body: 'assert_eq!(reversed(&[1,2,3]), vec![3,2,1]);' },
    { name: 'empty_input', body: 'assert!(reversed(&[]).is_empty());' },
    { name: 'preserve_input', body: 'let input = vec![1,2,3]; let _ = reversed(&input); assert_eq!(input, vec![1,2,3]);' },
  ],
  'rust-frequency': [
    { name: 'count_occurrences', body: 'assert_eq!(frequencies(&[2,1,2,3,1,2]), std::collections::HashMap::from([(1,2),(2,3),(3,1)]));' },
    { name: 'empty_input', body: 'assert!(frequencies(&[]).is_empty());' },
    { name: 'negative_keys', body: 'assert_eq!(frequencies(&[-1,-1,0]), std::collections::HashMap::from([(-1,2),(0,1)]));' },
  ],
  'rust-brackets': [
    { name: 'nested_and_empty', body: 'assert!(balanced("{[()]}")); assert!(balanced(""));' },
    { name: 'mismatched_brackets', body: 'assert!(!balanced("([)]")); assert!(!balanced(")")); assert!(!balanced("("));' },
    { name: 'reject_other_characters', body: 'assert!(!balanced("a"));' },
  ],
  'rust-intervals': [
    { name: 'unsorted_overlaps', body: 'assert_eq!(merge(vec![(8,10),(2,6),(1,3)]),vec![(1,6),(8,10)]);' },
    { name: 'empty_input', body: 'assert!(merge(vec![]).is_empty());' },
    { name: 'touching_and_nested', body: 'assert_eq!(merge(vec![(1,2),(2,4),(2,3)]), vec![(1,4)]);' },
  ],
  'rust-heap': [
    { name: 'kth_largest_value', body: 'assert_eq!(kth_largest(&[3,2,1,5,6,4],2),Some(5));' },
    { name: 'invalid_k', body: 'assert_eq!(kth_largest(&[1],0),None); assert_eq!(kth_largest(&[1],2),None);' },
    { name: 'duplicates_count', body: 'assert_eq!(kth_largest(&[3,3,2],2),Some(3));' },
  ],
  'rust-bfs': [
    { name: 'shortest_route', body: 'let graph = vec![vec![1,2],vec![3],vec![3],vec![]]; assert_eq!(shortest_path(&graph,0,3),Some(2));' },
    { name: 'cycles_and_unreachable', body: 'let graph = vec![vec![1],vec![0],vec![]]; assert_eq!(shortest_path(&graph,0,2),None); assert_eq!(shortest_path(&graph,0,0),Some(0));' },
    { name: 'invalid_endpoints', body: 'assert_eq!(shortest_path(&[],0,0),None);' },
  ],
  'rust-dijkstra': [
    { name: 'weighted_routes', body: 'let graph = vec![vec![(1,4),(2,1)],vec![],vec![(1,2)],vec![]]; assert_eq!(distances(&graph,0),vec![0,3,1,usize::MAX]);' },
    { name: 'invalid_start', body: 'assert_eq!(distances(&[vec![]],7),vec![usize::MAX]);' },
    { name: 'zero_weight_cycle', body: 'assert_eq!(distances(&[vec![(1,0)],vec![(0,0)]],0),vec![0,0]);' },
  ],
  'rust-find-index': [
    { name: 'first_match', body: 'assert_eq!(find_index(&[4,7,4],4),Some(0)); assert_eq!(find_index(&[4,7,4],7),Some(1));' },
    { name: 'missing_and_empty', body: 'assert_eq!(find_index(&[1,2],3),None); assert_eq!(find_index(&[],1),None);' },
    { name: 'input_unchanged', body: 'let input = [3,-1,3]; assert_eq!(find_index(&input,-1),Some(1)); assert_eq!(input,[3,-1,3]);' },
  ],
  'rust-prefix-sums': [
    { name: 'running_totals', body: 'assert_eq!(prefix_sums(&[3,-1,4]),vec![3,2,6]);' },
    { name: 'empty_and_zero', body: 'assert!(prefix_sums(&[]).is_empty()); assert_eq!(prefix_sums(&[0,0]),vec![0,0]);' },
    { name: 'widen_before_adding', body: 'assert_eq!(prefix_sums(&[i32::MAX,1,i32::MIN]),vec![2147483647,2147483648,0]);' },
  ],
  'rust-palindrome': [
    { name: 'ascii_cases', body: 'assert!(palindrome("racecar")); assert!(!palindrome("rust")); assert!(palindrome(""));' },
    { name: 'unicode_scalars', body: 'assert!(palindrome("été")); assert!(palindrome("🦀a🦀")); assert!(!palindrome("éa"));' },
    { name: 'case_and_space_are_significant', body: 'assert!(!palindrome("Aa")); assert!(!palindrome("a a ")); assert!(palindrome(" a "));' },
  ],
  'rust-move-zeroes': [
    { name: 'stable_partition', body: 'let mut values=[0,3,0,1,2]; move_zeroes(&mut values); assert_eq!(values,[3,1,2,0,0]);' },
    { name: 'empty_and_all_zero', body: 'let mut empty=[]; move_zeroes(&mut empty); let mut zeroes=[0,0]; move_zeroes(&mut zeroes); assert_eq!(zeroes,[0,0]);' },
    { name: 'negative_and_no_zero', body: 'let mut values=[-1,2,-3]; move_zeroes(&mut values); assert_eq!(values,[-1,2,-3]); let mut other=[0,-2,0,-1]; move_zeroes(&mut other); assert_eq!(other,[-2,-1,0,0]);' },
  ],
  'rust-expression': [
    { name: 'typed_instructions', body: 'use Token::*; assert_eq!(evaluate(&[Number(2),Number(3),Add,Number(4),Multiply]),Some(20)); assert_eq!(evaluate(&[Number(-3)]),Some(-3));' },
    { name: 'invalid_stack_shapes', body: 'use Token::*; assert_eq!(evaluate(&[]),None); assert_eq!(evaluate(&[Number(1),Add]),None); assert_eq!(evaluate(&[Number(1),Number(2)]),None);' },
    { name: 'checked_arithmetic', body: 'use Token::*; assert_eq!(evaluate(&[Number(i32::MAX),Number(1),Add]),None); assert_eq!(evaluate(&[Number(i32::MAX),Number(2),Multiply]),None);' },
  ],
  'rust-parse-sum': [
    { name: 'valid_whitespace', body: 'assert_eq!(parse_sum("3\\t-1\\n4"),Ok(6)); assert_eq!(parse_sum("  "),Ok(0));' },
    { name: 'parse_errors', body: 'assert_eq!(parse_sum("3 nope"),Err(SumError::InvalidToken)); assert_eq!(parse_sum("2147483648"),Err(SumError::InvalidToken));' },
    { name: 'overflow_and_first_error', body: 'assert_eq!(parse_sum("2147483647 1 nope"),Err(SumError::Overflow)); assert_eq!(parse_sum("-2147483648 -1"),Err(SumError::Overflow)); assert_eq!(parse_sum("nope 2147483647 1"),Err(SumError::InvalidToken));' },
  ],
  'rust-generic-dedup': [
    { name: 'sort_then_dedup', body: 'assert_eq!(unique_sorted(vec![3,1,3,2]),vec![1,2,3]); assert!(unique_sorted(Vec::<i32>::new()).is_empty());' },
    { name: 'owned_strings', body: 'let values=vec![String::from("pear"),String::from("apple"),String::from("pear")]; assert_eq!(unique_sorted(values),vec!["apple","pear"]);' },
    { name: 'no_clone_or_copy_bound', body: '#[derive(Debug,PartialEq,Eq,PartialOrd,Ord)] struct Key(i32); assert_eq!(unique_sorted(vec![Key(2),Key(1),Key(2)]),vec![Key(1),Key(2)]);' },
  ],
  'rust-longest-word': [
    { name: 'earliest_tie', body: 'assert_eq!(longest_word("learn Rust daily"),Some("learn"));' },
    { name: 'unicode_length', body: 'assert_eq!(longest_word("é abc"),Some("abc")); assert_eq!(longest_word("éé abc"),Some("abc"));' },
    { name: 'borrowed_and_empty', body: 'let input=String::from("a longer word"); let word=longest_word(&input).unwrap(); assert_eq!(word,"longer"); assert_eq!(word.as_ptr(),input[2..].as_ptr()); assert_eq!(longest_word(" \\t\\n"),None);' },
  ],
  'rust-btree-range': [
    { name: 'inclusive_sorted_unique', body: 'assert_eq!(range_values(&[8,2,5,2,9],2,8),vec![2,5,8]);' },
    { name: 'invalid_and_empty_ranges', body: 'assert!(range_values(&[1,2],8,2).is_empty()); assert!(range_values(&[],0,1).is_empty()); assert!(range_values(&[1],2,4).is_empty());' },
    { name: 'extreme_and_equal_bounds', body: 'assert_eq!(range_values(&[i32::MAX,0,i32::MIN],i32::MIN,i32::MAX),vec![i32::MIN,0,i32::MAX]); assert_eq!(range_values(&[3,3,4],3,3),vec![3]);' },
  ],
  'rust-window-struct': [
    { name: 'rolling_window', body: 'let mut window=WindowSum::new(2); assert_eq!(window.push(3),3); assert_eq!(window.push(4),7); assert_eq!(window.push(-1),3);' },
    { name: 'zero_capacity', body: 'let mut window=WindowSum::new(0); assert_eq!(window.push(7),0); assert_eq!(window.push(-2),0); assert!(window.values.is_empty());' },
    { name: 'wide_sum_and_eviction', body: 'let mut window=WindowSum::new(2); assert_eq!(window.push(i32::MAX),2147483647); assert_eq!(window.push(i32::MAX),4294967294); assert_eq!(window.push(0),2147483647);' },
  ],
  'rust-rc-tree': [
    { name: 'ordinary_tree', body: 'use std::rc::Rc; let root=Rc::new(Node{value:3,left:Some(Rc::new(Node{value:2,left:None,right:None})),right:Some(Rc::new(Node{value:5,left:None,right:None}))}); assert_eq!(tree_sum(Some(&root)),10); assert_eq!(tree_sum(None),0);' },
    { name: 'shared_subtree_positions', body: 'use std::rc::Rc; let leaf=Rc::new(Node{value:4,left:None,right:None}); let root=Rc::new(Node{value:-1,left:Some(Rc::clone(&leaf)),right:Some(Rc::clone(&leaf))}); assert_eq!(tree_sum(Some(&root)),7); assert_eq!(Rc::strong_count(&leaf),3); assert_eq!(Rc::strong_count(&root),1);' },
    { name: 'wide_node_sum', body: 'use std::rc::Rc; let root=Rc::new(Node{value:i32::MAX,left:Some(Rc::new(Node{value:1,left:None,right:None})),right:None}); assert_eq!(tree_sum(Some(&root)),2147483648);' },
  ],
  'rust-prefix-iterator': [
    { name: 'running_values', body: 'assert_eq!(PrefixSums::new([2,-1,4].into_iter()).collect::<Vec<_>>(),vec![2,1,5]);' },
    { name: 'lazy_infinite_input', body: 'assert_eq!(PrefixSums::new(std::iter::repeat(2)).take(3).collect::<Vec<_>>(),vec![2,4,6]);' },
    { name: 'empty_and_wide_values', body: 'assert_eq!(PrefixSums::new(std::iter::empty::<i32>()).next(),None); assert_eq!(PrefixSums::new([i32::MAX,1].into_iter()).collect::<Vec<_>>(),vec![2147483647,2147483648]);' },
  ],
  'rust-scoped-sum': [
    { name: 'parallel_reduction', body: 'assert_eq!(parallel_sum(&[1,-2,3,4]),Ok(6)); assert_eq!(parallel_sum(&[7]),Ok(7));' },
    { name: 'empty_and_wide_values', body: 'assert_eq!(parallel_sum(&[]),Ok(0)); assert_eq!(parallel_sum(&[i32::MAX,i32::MAX]),Ok(4294967294));' },
    { name: 'borrowed_local_input', body: 'let values=vec![-3,1,2,7,-4]; assert_eq!(parallel_sum(&values),Ok(3)); assert_eq!(values,vec![-3,1,2,7,-4]);' },
  ],
  'rust-shared-max': [
    { name: 'negative_maximum', body: 'assert_eq!(shared_max(&[-8,-2,-5]),Ok(Some(-2)));' },
    { name: 'empty_and_single', body: 'assert_eq!(shared_max(&[]),Ok(None)); assert_eq!(shared_max(&[i32::MIN]),Ok(Some(i32::MIN)));' },
    { name: 'both_halves_contribute', body: 'assert_eq!(shared_max(&[9,1,2,3]),Ok(Some(9))); assert_eq!(shared_max(&[1,2,3,9]),Ok(Some(9)));' },
  ],
  'rust-channel-merge': [
    { name: 'sort_and_merge_duplicates', body: 'assert_eq!(channel_merge(vec![4,1],vec![3,1]),Ok(vec![1,1,3,4]));' },
    { name: 'empty_chunks', body: 'assert_eq!(channel_merge(vec![],vec![]),Ok(vec![])); assert_eq!(channel_merge(vec![],vec![3,-1]),Ok(vec![-1,3]));' },
    { name: 'arrival_order_independent', body: 'let left=(0..1000).rev().collect::<Vec<i32>>(); let expected=(-1..1000).collect::<Vec<i32>>(); assert_eq!(channel_merge(left,vec![-1]),Ok(expected)); assert_eq!(channel_merge(vec![8,2],vec![9,-4,2]),Ok(vec![-4,2,2,8,9]));' },
  ],
  'rust-macro-lcs': [
    { name: 'subsequence_not_substring', body: 'assert_eq!(lcs_len(b"abcde",b"ace"),3); assert_eq!(lcs_len(b"abc",b"bac"),2);' },
    { name: 'boundaries_and_repetitions', body: 'assert_eq!(lcs_len(b"",b"abc"),0); assert_eq!(lcs_len(b"abc",b""),0); assert_eq!(lcs_len(b"aaa",b"aa"),2); assert_eq!(lcs_len(b"a",b"z"),0);' },
    { name: 'macro_argument_evaluation', body: 'let mut calls=0; let mut grid: Vec<Vec<usize>>=table!({calls+=1;2},{calls+=1;3},{calls+=1;0usize}); assert_eq!(calls,3); assert_eq!(grid,vec![vec![0;3];2]); grid[0][0]=7; assert_eq!(grid[1][0],0);' },
  ],
}

const java: Record<string, TestCase[]> = {
  ...javaDsaTests,
  ...javaRoadmapTests,
  'java-max': [
    { name: 'maximum_value', body: 'assert Solution.maximum(new int[]{3,9,2,7}).getAsInt() == 9;' },
    { name: 'empty_input', body: 'assert Solution.maximum(new int[]{}).isEmpty();' },
    { name: 'negative_values', body: 'assert Solution.maximum(new int[]{-9,-2,-7}).getAsInt() == -2;' },
  ],
  'java-reverse': [
    { name: 'reverse_sequence', body: 'assert Solution.reversed(java.util.List.of(1,2,3)).equals(java.util.List.of(3,2,1));' },
    { name: 'empty_input', body: 'assert Solution.reversed(java.util.List.of()).isEmpty();' },
    { name: 'preserve_immutable_input', body: 'var input = java.util.List.of(1,2,3); Solution.reversed(input); assert input.equals(java.util.List.of(1,2,3));' },
  ],
  'java-frequency': [
    { name: 'count_occurrences', body: 'assert Solution.frequencies(new int[]{2,1,2,3,1,2}).equals(java.util.Map.of(1,2,2,3,3,1));' },
    { name: 'empty_input', body: 'assert Solution.frequencies(new int[]{}).isEmpty();' },
    { name: 'negative_keys', body: 'assert Solution.frequencies(new int[]{-1,-1,0}).equals(java.util.Map.of(-1,2,0,1));' },
  ],
  'java-brackets': [
    { name: 'nested_and_empty', body: 'assert Solution.balanced("{[()]}"); assert Solution.balanced("");' },
    { name: 'mismatched_brackets', body: 'assert !Solution.balanced("([)]"); assert !Solution.balanced(")"); assert !Solution.balanced("(");' },
    { name: 'reject_other_characters', body: 'assert !Solution.balanced("a");' },
  ],
  'java-intervals': [
    { name: 'unsorted_overlaps', body: 'assert java.util.Arrays.deepEquals(Solution.merge(new int[][]{{8,10},{2,6},{1,3}}),new int[][]{{1,6},{8,10}});' },
    { name: 'empty_input', body: 'assert Solution.merge(new int[][]{}).length == 0;' },
    { name: 'preserve_inner_arrays', body: 'int[] first = {1,3}; Solution.merge(new int[][]{first,{2,6}}); assert first[1] == 3;' },
    { name: 'overflow_safe_sorting', body: 'assert java.util.Arrays.deepEquals(Solution.merge(new int[][]{{0,Integer.MAX_VALUE},{Integer.MIN_VALUE,-1}}),new int[][]{{Integer.MIN_VALUE,-1},{0,Integer.MAX_VALUE}});' },
  ],
  'java-heap': [
    { name: 'kth_largest_value', body: 'assert Solution.kthLargest(new int[]{3,2,1,5,6,4},2).getAsInt() == 5;' },
    { name: 'invalid_k', body: 'assert Solution.kthLargest(new int[]{1},0).isEmpty(); assert Solution.kthLargest(new int[]{1},2).isEmpty();' },
    { name: 'duplicates_count', body: 'assert Solution.kthLargest(new int[]{3,3,2},2).getAsInt() == 3;' },
  ],
  'java-bfs': [
    { name: 'shortest_route', body: 'java.util.List<java.util.List<Integer>> graph = java.util.List.of(java.util.List.of(1,2),java.util.List.of(3),java.util.List.of(3),java.util.List.of()); assert Solution.shortestPath(graph,0,3) == 2;' },
    { name: 'cycles_and_unreachable', body: 'java.util.List<java.util.List<Integer>> graph = java.util.List.of(java.util.List.of(1),java.util.List.of(0),java.util.List.of()); assert Solution.shortestPath(graph,0,2) == -1; assert Solution.shortestPath(graph,0,0) == 0;' },
    { name: 'invalid_endpoints', body: 'assert Solution.shortestPath(java.util.List.of(),0,0) == -1;' },
  ],
  'java-dijkstra': [
    { name: 'weighted_routes', body: 'java.util.List<java.util.List<Solution.Edge>> graph = java.util.List.of(java.util.List.of(new Solution.Edge(1,4),new Solution.Edge(2,1)),java.util.List.of(),java.util.List.of(new Solution.Edge(1,2)),java.util.List.of()); assert java.util.Arrays.equals(Solution.distances(graph,0),new long[]{0,3,1,Long.MAX_VALUE});' },
    { name: 'invalid_start', body: 'assert java.util.Arrays.equals(Solution.distances(java.util.List.of(java.util.List.of()),-1),new long[]{Long.MAX_VALUE});' },
    { name: 'zero_weight_cycle', body: 'java.util.List<java.util.List<Solution.Edge>> graph = java.util.List.of(java.util.List.of(new Solution.Edge(1,0)),java.util.List.of(new Solution.Edge(0,0))); assert java.util.Arrays.equals(Solution.distances(graph,0),new long[]{0,0});' },
  ],
}

export function buildHarness(exercise: Exercise, code: string): Record<string, string> {
  const cases = (exercise.language === 'Rust' ? rust : java)[exercise.id]
  if (!cases) throw new Error(`No test harness for ${exercise.id}`)
  if (exercise.language === 'Rust') {
    const tests = cases.map(test => `#[test]\nfn ${test.name}() { ${test.body} }`).join('\n')
    return {
      'solution.rs': `${code}\n\n#[cfg(test)]\nmod syntax_checks {\nuse super::*;\n${tests}\n}\n`,
    }
  }
  return {
    'Solution.java': code,
    'Runner.java': `public class Runner {
  @FunctionalInterface
  interface Check { void run() throws Exception; }
  static int failed = 0;
  static void test(String name, Check body) {
    try { body.run(); System.out.println("PASS " + name); }
    catch (Throwable error) {
      failed++;
      System.out.println("FAIL " + name);
      error.printStackTrace(System.out);
    }
  }
  public static void main(String[] args) {
    ${cases.map(test => `test("${test.name}", () -> { ${test.body} });`).join('\n    ')}
    System.out.println((${cases.length} - failed) + "/${cases.length} tests passed");
    if (failed > 0) System.exit(1);
  }
}\n`,
  }
}
