import type { TestCase } from './harness.ts'

export const javaRoadmapTests: Record<string, TestCase[]> = {
  'java-find-index': [
    { name: 'first_match', body: 'assert Solution.firstPosition(new int[]{4,7,4},4).equals(java.util.OptionalInt.of(0)); assert Solution.firstPosition(new int[]{4,7,4},7).equals(java.util.OptionalInt.of(1));' },
    { name: 'missing_and_empty', body: 'assert Solution.firstPosition(new int[]{},1).isEmpty(); assert Solution.firstPosition(new int[]{1,2},3).isEmpty();' },
    { name: 'extremes_and_preservation', body: 'int[] values={Integer.MIN_VALUE,Integer.MAX_VALUE}; assert Solution.firstPosition(values,Integer.MAX_VALUE).getAsInt()==1; assert java.util.Arrays.equals(values,new int[]{Integer.MIN_VALUE,Integer.MAX_VALUE});' },
  ],
  'java-prefix-sums': [
    { name: 'mixed_signs', body: 'assert java.util.Arrays.equals(Solution.prefixSums(new int[]{3,-1,4}),new long[]{3,2,6}); assert Solution.prefixSums(new int[]{}).length==0;' },
    { name: 'wide_accumulation', body: 'assert java.util.Arrays.equals(Solution.prefixSums(new int[]{Integer.MAX_VALUE,Integer.MAX_VALUE,1}),new long[]{2147483647L,4294967294L,4294967295L}); assert java.util.Arrays.equals(Solution.prefixSums(new int[]{Integer.MIN_VALUE,-1}),new long[]{-2147483648L,-2147483649L});' },
    { name: 'preserve_input', body: 'int[] values={2,0,-1}; Solution.prefixSums(values); assert java.util.Arrays.equals(values,new int[]{2,0,-1});' },
  ],
  'java-palindrome': [
    { name: 'ascii_boundaries', body: 'assert Solution.palindrome(""); assert Solution.palindrome("x"); assert Solution.palindrome("abba"); assert !Solution.palindrome("java");' },
    { name: 'unicode_code_points', body: 'assert Solution.palindrome("🦀a🦀"); assert Solution.palindrome("été"); assert Solution.palindrome("🦀"); assert !Solution.palindrome("🦀a🦊");' },
    { name: 'significant_case_and_spaces', body: 'assert !Solution.palindrome("Aa"); assert !Solution.palindrome("a a "); assert !Solution.palindrome("e\\u0301");' },
  ],
  'java-move-zeroes': [
    { name: 'stable_compaction', body: 'int[] values={0,3,0,1,2}; Solution.moveZeroes(values); assert java.util.Arrays.equals(values,new int[]{3,1,2,0,0});' },
    { name: 'all_or_no_zeroes', body: 'int[] zeroes={0,0,0}; Solution.moveZeroes(zeroes); assert java.util.Arrays.equals(zeroes,new int[]{0,0,0}); int[] values={-1,2,Integer.MIN_VALUE}; Solution.moveZeroes(values); assert java.util.Arrays.equals(values,new int[]{-1,2,Integer.MIN_VALUE});' },
    { name: 'empty_single_and_trailing', body: 'Solution.moveZeroes(new int[]{}); int[] values={0,1,0}; Solution.moveZeroes(values); assert java.util.Arrays.equals(values,new int[]{1,0,0}); int[] single={7}; Solution.moveZeroes(single); assert single[0]==7;' },
  ],
  'java-postfix': [
    { name: 'operand_order', body: 'assert Solution.evaluate(java.util.List.of(new Solution.Token(Solution.Kind.NUMBER,8),new Solution.Token(Solution.Kind.NUMBER,3),new Solution.Token(Solution.Kind.SUBTRACT,0)))==5; assert Solution.evaluate(java.util.List.of(new Solution.Token(Solution.Kind.NUMBER,2),new Solution.Token(Solution.Kind.NUMBER,3),new Solution.Token(Solution.Kind.SUBTRACT,99)))==-1;' },
    { name: 'nested_expression', body: 'assert Solution.evaluate(java.util.List.of(new Solution.Token(Solution.Kind.NUMBER,2),new Solution.Token(Solution.Kind.NUMBER,3),new Solution.Token(Solution.Kind.ADD,0),new Solution.Token(Solution.Kind.NUMBER,4),new Solution.Token(Solution.Kind.SUBTRACT,0)))==1; assert Solution.evaluate(java.util.List.of(new Solution.Token(Solution.Kind.NUMBER,0)))==0;' },
    { name: 'invalid_stack_shapes', body: 'for(java.util.List<Solution.Token> tokens:java.util.List.of(java.util.List.<Solution.Token>of(),java.util.List.of(new Solution.Token(Solution.Kind.ADD,0)),java.util.List.of(new Solution.Token(Solution.Kind.NUMBER,1),new Solution.Token(Solution.Kind.ADD,0)),java.util.List.of(new Solution.Token(Solution.Kind.NUMBER,1),new Solution.Token(Solution.Kind.NUMBER,2)))) { boolean rejected=false; try { Solution.evaluate(tokens); } catch(IllegalArgumentException expected) { rejected=true; } assert rejected; }' },
  ],
  'java-checked-sum': [
    { name: 'valid_and_empty', body: 'assert Solution.checkedSum(java.util.List.of("4","-2","7")).equals(java.util.OptionalLong.of(9)); assert Solution.checkedSum(java.util.List.of()).equals(java.util.OptionalLong.of(0)); assert Solution.checkedSum(java.util.List.of("+3","-3")).equals(java.util.OptionalLong.of(0));' },
    { name: 'parse_failures', body: 'for(String token:java.util.List.of("oops",""," 2","2 ","9223372036854775808")) assert Solution.checkedSum(java.util.List.of("1",token)).isEmpty();' },
    { name: 'checked_intermediate_sum', body: 'assert Solution.checkedSum(java.util.List.of("9223372036854775807","1","-1")).isEmpty(); assert Solution.checkedSum(java.util.List.of("-9223372036854775808","-1")).isEmpty(); assert Solution.checkedSum(java.util.List.of("-9223372036854775808","9223372036854775807")).equals(java.util.OptionalLong.of(-1));' },
  ],
  'java-generic-dedup': [
    { name: 'integers_and_input_preservation', body: 'java.util.List<Integer> input=java.util.List.of(3,1,3,2); assert Solution.sortedUnique(input).equals(java.util.List.of(1,2,3)); assert input.equals(java.util.List.of(3,1,3,2)); assert Solution.sortedUnique(java.util.List.<Integer>of()).isEmpty();' },
    { name: 'string_order', body: 'assert Solution.sortedUnique(java.util.List.of("pear","apple","pear")).equals(java.util.List.of("apple","pear"));' },
    { name: 'inherited_comparable_bound', body: 'class Parent implements Comparable<Parent> { final int value; Parent(int value) { this.value=value; } public int compareTo(Parent other) { return Integer.compare(value,other.value); } } class Child extends Parent { Child(int value) { super(value); } } java.util.List<Child> result=Solution.sortedUnique(java.util.List.of(new Child(2),new Child(1),new Child(2))); assert result.size()==2; assert result.get(0).value==1; assert result.get(1).value==2;' },
  ],
  'java-longest-word': [
    { name: 'first_on_tie', body: 'assert Solution.longestWord(java.util.List.of("rust","java","go")).equals(java.util.Optional.of("rust")); assert Solution.longestWord(java.util.List.of("a","bbb","ccc")).equals(java.util.Optional.of("bbb"));' },
    { name: 'code_point_length', body: 'assert Solution.longestWord(java.util.List.of("🦀","ab")).equals(java.util.Optional.of("ab")); assert Solution.longestWord(java.util.List.of("🦀🦀","abc")).equals(java.util.Optional.of("abc"));' },
    { name: 'empty_words_and_source', body: 'assert Solution.longestWord(java.util.List.of()).isEmpty(); assert Solution.longestWord(java.util.List.of("","")).equals(java.util.Optional.of("")); java.util.List<String> input=java.util.List.of("a","longer","b"); assert Solution.longestWord(input).equals(java.util.Optional.of("longer")); assert input.equals(java.util.List.of("a","longer","b"));' },
  ],
  'java-ordered-range': [
    { name: 'inclusive_distinct_range', body: 'assert Solution.rangeDistinct(new int[]{5,1,3,3,7},3,5).equals(java.util.List.of(3,5)); assert Solution.rangeDistinct(new int[]{3,3,1},3,3).equals(java.util.List.of(3));' },
    { name: 'empty_and_reversed', body: 'assert Solution.rangeDistinct(new int[]{},0,3).isEmpty(); assert Solution.rangeDistinct(new int[]{1,2},3,1).isEmpty(); assert Solution.rangeDistinct(new int[]{1,2},4,5).isEmpty();' },
    { name: 'extreme_bounds_and_preservation', body: 'int[] values={Integer.MAX_VALUE,0,Integer.MIN_VALUE}; assert Solution.rangeDistinct(values,Integer.MIN_VALUE,Integer.MAX_VALUE).equals(java.util.List.of(Integer.MIN_VALUE,0,Integer.MAX_VALUE)); assert Solution.rangeDistinct(values,Integer.MAX_VALUE,Integer.MAX_VALUE).equals(java.util.List.of(Integer.MAX_VALUE)); assert java.util.Arrays.equals(values,new int[]{Integer.MAX_VALUE,0,Integer.MIN_VALUE});' },
  ],
  'java-window-class': [
    { name: 'eviction_and_partial_windows', body: 'assert java.util.Arrays.equals(Solution.rollingSums(new int[]{2,4,1,3},2),new long[]{2,6,5,4}); assert java.util.Arrays.equals(Solution.rollingSums(new int[]{2,-4},9),new long[]{2,-2}); assert Solution.rollingSums(new int[]{},2).length==0;' },
    { name: 'wide_sum_and_direct_class', body: 'assert java.util.Arrays.equals(Solution.rollingSums(new int[]{Integer.MAX_VALUE,Integer.MAX_VALUE,-1},2),new long[]{2147483647L,4294967294L,2147483646L}); Solution.Window window=new Solution.Window(1); assert window.add(7)==7; assert window.add(-3)==-3;' },
    { name: 'invalid_capacity_even_when_empty', body: 'for(int width:new int[]{0,-1}) { boolean rejected=false; try { Solution.rollingSums(new int[]{},width); } catch(IllegalArgumentException expected) { rejected=true; } assert rejected; rejected=false; try { new Solution.Window(width); } catch(IllegalArgumentException expected) { rejected=true; } assert rejected; }' },
  ],
  'java-tree-dfs': [
    { name: 'branching_and_missing_links', body: 'assert Solution.treeSum(null)==0; assert Solution.treeSum(new Solution.Node(2,new Solution.Node(3,null,null),new Solution.Node(5,null,null)))==10; assert Solution.treeSum(new Solution.Node(-2,null,new Solution.Node(1,null,null)))==-1;' },
    { name: 'shared_positions_and_wide_sum', body: 'Solution.Node leaf=new Solution.Node(4,null,null); assert Solution.treeSum(new Solution.Node(1,leaf,leaf))==9; assert Solution.treeSum(new Solution.Node(Integer.MAX_VALUE,new Solution.Node(Integer.MAX_VALUE,null,null),null))==4294967294L;' },
    { name: 'deep_tree_without_recursive_stack', body: 'Solution.Node root=null; for(int i=0;i<20000;i++) root=new Solution.Node(1,root,null); assert Solution.treeSum(root)==20000;' },
  ],
  'java-prefix-iterator': [
    { name: 'nonconsuming_availability', body: 'java.util.PrimitiveIterator.OfLong iterator=Solution.prefixes(new int[]{3,-1,4}); assert iterator.hasNext(); assert iterator.hasNext(); assert iterator.nextLong()==3; assert iterator.nextLong()==2; assert iterator.hasNext(); assert iterator.nextLong()==6; assert !iterator.hasNext(); boolean rejected=false; try { iterator.nextLong(); } catch(java.util.NoSuchElementException expected) { rejected=true; } assert rejected;' },
    { name: 'empty_exhaustion', body: 'java.util.PrimitiveIterator.OfLong iterator=Solution.prefixes(new int[]{}); assert !iterator.hasNext(); boolean rejected=false; try { iterator.nextLong(); } catch(java.util.NoSuchElementException expected) { rejected=true; } assert rejected;' },
    { name: 'independent_wide_state', body: 'int[] values={Integer.MAX_VALUE,1}; java.util.PrimitiveIterator.OfLong first=Solution.prefixes(values),second=Solution.prefixes(values); assert first.nextLong()==2147483647L; assert first.nextLong()==2147483648L; assert second.nextLong()==2147483647L; assert second.nextLong()==2147483648L; assert java.util.Arrays.equals(values,new int[]{Integer.MAX_VALUE,1});' },
  ],
  'java-parallel-sum': [
    { name: 'odd_chunks_and_empty', body: 'assert Solution.parallelSum(new int[]{3,-2,7,1,4})==13; assert Solution.parallelSum(new int[]{})==0; assert Solution.parallelSum(new int[]{-7})==-7;' },
    { name: 'wide_and_preserved', body: 'int[] values={Integer.MAX_VALUE,Integer.MAX_VALUE,1}; assert Solution.parallelSum(values)==4294967295L; assert java.util.Arrays.equals(values,new int[]{Integer.MAX_VALUE,Integer.MAX_VALUE,1});' },
    { name: 'repeatable_reduction', body: 'int[] values=new int[25001]; java.util.Arrays.fill(values,2); for(int i=0;i<5;i++) assert Solution.parallelSum(values)==50002;' },
  ],
  'java-atomic-maximum': [
    { name: 'empty_negative_and_sentinel', body: 'assert Solution.concurrentMaximum(new int[]{}).isEmpty(); assert Solution.concurrentMaximum(new int[]{-9,-2,-7}).equals(java.util.OptionalInt.of(-2)); assert Solution.concurrentMaximum(new int[]{Integer.MIN_VALUE}).equals(java.util.OptionalInt.of(Integer.MIN_VALUE));' },
    { name: 'either_chunk_and_preservation', body: 'int[] values={99,0,0,-1}; assert Solution.concurrentMaximum(values).getAsInt()==99; assert java.util.Arrays.equals(values,new int[]{99,0,0,-1}); assert Solution.concurrentMaximum(new int[]{-1,0,0,99}).getAsInt()==99;' },
    { name: 'repeated_shared_updates', body: 'int[] values=new int[2000]; for(int i=0;i<values.length;i++) values[i]=i%2==0?i:-i; for(int i=0;i<10;i++) assert Solution.concurrentMaximum(values).getAsInt()==1998;' },
  ],
  'java-future-merge': [
    { name: 'sorted_merge_and_duplicates', body: 'assert java.util.Arrays.equals(Solution.parallelMerge(new int[]{4,1,4},new int[]{3,2}),new int[]{1,2,3,4,4});' },
    { name: 'empty_chunks', body: 'assert Solution.parallelMerge(new int[]{},new int[]{}).length==0; assert java.util.Arrays.equals(Solution.parallelMerge(new int[]{},new int[]{3,1}),new int[]{1,3}); assert java.util.Arrays.equals(Solution.parallelMerge(new int[]{3,1},new int[]{}),new int[]{1,3});' },
    { name: 'extremes_and_preservation', body: 'int[] left={Integer.MAX_VALUE,Integer.MIN_VALUE},right={0,-1}; assert java.util.Arrays.equals(Solution.parallelMerge(left,right),new int[]{Integer.MIN_VALUE,-1,0,Integer.MAX_VALUE}); assert java.util.Arrays.equals(left,new int[]{Integer.MAX_VALUE,Integer.MIN_VALUE}); assert java.util.Arrays.equals(right,new int[]{0,-1});' },
  ],
  'java-lcs': [
    { name: 'subsequence_not_substring', body: 'assert Solution.lcsLength("abcde","ace")==3; assert Solution.lcsLength("abc","acb")==2; assert Solution.lcsLength("aaaa","aa")==2; assert Solution.lcsLength("abc","cba")==1;' },
    { name: 'empty_and_disjoint', body: 'assert Solution.lcsLength("","abc")==0; assert Solution.lcsLength("abc","")==0; assert Solution.lcsLength("","")==0; assert Solution.lcsLength("abc","xyz")==0;' },
    { name: 'unicode_code_points', body: 'assert Solution.lcsLength("🦀","🦊")==0; assert Solution.lcsLength("🦀","🦀")==1; assert Solution.lcsLength("🦀a🦊","a🦊")==2;' },
    { name: 'maximum_stated_size', body: 'assert Solution.lcsLength("a".repeat(1000),"a".repeat(1000))==1000;' },
  ],
}
