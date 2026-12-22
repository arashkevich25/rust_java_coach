import type { TestCase } from './harness.ts'

export const rustDsaTests: Record<string, TestCase[]> = {
  'rust-binary-search': [
    { name: 'first_duplicate', body: 'assert_eq!(binary_search_first(&[1,2,2,2,5],2),Some(1)); assert_eq!(binary_search_first(&[2,2,2],2),Some(0));' },
    { name: 'absent_and_empty', body: 'assert_eq!(binary_search_first(&[],2),None); assert_eq!(binary_search_first(&[1,3],0),None); assert_eq!(binary_search_first(&[1,3],2),None); assert_eq!(binary_search_first(&[1,3],4),None);' },
    { name: 'endpoints', body: 'assert_eq!(binary_search_first(&[i32::MIN,0,i32::MAX],i32::MAX),Some(2)); assert_eq!(binary_search_first(&[7],7),Some(0));' },
  ],
  'rust-two-sum': [
    { name: 'one_pass_pair', body: 'assert_eq!(two_sum(&[2,7,11,15],9),Some((0,1))); assert_eq!(two_sum(&[1,1,3],4),Some((0,2)));' },
    { name: 'distinct_indices_and_ties', body: 'assert_eq!(two_sum(&[2],4),None); assert_eq!(two_sum(&[2,2],4),Some((0,1))); assert_eq!(two_sum(&[1,3,2,2],4),Some((0,1))); assert_eq!(two_sum(&[],0),None);' },
    { name: 'wide_arithmetic', body: 'assert_eq!(two_sum(&[i32::MIN,i32::MAX],-1),Some((0,1))); assert_eq!(two_sum(&[i32::MAX,i32::MAX],4294967294),Some((0,1))); assert_eq!(two_sum(&[1,-1],i64::MAX),None); assert_eq!(two_sum(&[1,-1],i64::MIN),None);' },
  ],
  'rust-longest-unique': [
    { name: 'window_never_moves_backward', body: 'assert_eq!(longest_unique("abba"),2); assert_eq!(longest_unique("pwwkew"),3); assert_eq!(longest_unique("abcabcbb"),3);' },
    { name: 'unicode_scalar_positions', body: 'assert_eq!(longest_unique("🦀a🦀b"),3); assert_eq!(longest_unique("éé"),1); assert_eq!(longest_unique("🦀🦀"),1);' },
    { name: 'empty_and_repeated', body: 'assert_eq!(longest_unique(""),0); assert_eq!(longest_unique("aaaa"),1); assert_eq!(longest_unique("abcd"),4);' },
  ],
  'rust-merge-sort': [
    { name: 'duplicates_and_negatives', body: 'assert_eq!(merge_sort(&[5,1,4,1,-2]),vec![-2,1,1,4,5]); assert_eq!(merge_sort(&[i32::MAX,0,i32::MIN]),vec![i32::MIN,0,i32::MAX]);' },
    { name: 'preserve_input_and_boundaries', body: 'let input=[3,1,2]; assert_eq!(merge_sort(&input),vec![1,2,3]); assert_eq!(input,[3,1,2]); assert!(merge_sort(&[]).is_empty()); assert_eq!(merge_sort(&[7]),vec![7]);' },
    { name: 'larger_reverse_input', body: 'let values=(0..4096).rev().collect::<Vec<i32>>(); assert_eq!(merge_sort(&values),(0..4096).collect::<Vec<i32>>());' },
  ],
  'rust-coin-change': [
    { name: 'greedy_counterexample', body: 'assert_eq!(minimum_coins(&[1,3,4],6),Some(2)); assert_eq!(minimum_coins(&[1,2,5],11),Some(3));' },
    { name: 'unreachable_and_zero', body: 'assert_eq!(minimum_coins(&[2],3),None); assert_eq!(minimum_coins(&[],0),Some(0)); assert_eq!(minimum_coins(&[],4),None);' },
    { name: 'zero_duplicate_and_large_denominations', body: 'assert_eq!(minimum_coins(&[0,2,2,4,usize::MAX],6),Some(2)); assert_eq!(minimum_coins(&[0],1),None); assert_eq!(minimum_coins(&[1],10000),Some(10000));' },
  ],
  'rust-union-find': [
    { name: 'separate_components', body: 'assert_eq!(component_count(5,&[(0,1),(1,2),(3,4)]),Ok(2)); assert_eq!(component_count(3,&[]),Ok(3)); assert_eq!(component_count(0,&[]),Ok(0));' },
    { name: 'redundant_edges_and_cycles', body: 'assert_eq!(component_count(4,&[(0,1),(1,0),(0,0),(2,3),(1,2),(3,0)]),Ok(1));' },
    { name: 'invalid_vertex', body: 'assert_eq!(component_count(3,&[(0,3)]),Err("invalid vertex")); assert_eq!(component_count(0,&[(0,0)]),Err("invalid vertex"));' },
    { name: 'connected_chain', body: 'let edges=(1..2048).map(|i|(i-1,i)).collect::<Vec<_>>(); assert_eq!(component_count(2048,&edges),Ok(1));' },
  ],
}

export const javaDsaTests: Record<string, TestCase[]> = {
  'java-binary-search': [
    { name: 'first_duplicate', body: 'assert Solution.firstIndex(new int[]{1,2,2,2,5},2)==1; assert Solution.firstIndex(new int[]{2,2,2},2)==0;' },
    { name: 'absent_and_empty', body: 'assert Solution.firstIndex(new int[]{},2)==-1; assert Solution.firstIndex(new int[]{1,3},0)==-1; assert Solution.firstIndex(new int[]{1,3},2)==-1; assert Solution.firstIndex(new int[]{1,3},4)==-1;' },
    { name: 'endpoints_and_input_preservation', body: 'int[] values={Integer.MIN_VALUE,0,Integer.MAX_VALUE}; assert Solution.firstIndex(values,Integer.MAX_VALUE)==2; assert java.util.Arrays.equals(values,new int[]{Integer.MIN_VALUE,0,Integer.MAX_VALUE}); assert Solution.firstIndex(new int[]{7},7)==0;' },
  ],
  'java-two-sum': [
    { name: 'one_pass_pair', body: 'assert java.util.Arrays.equals(Solution.twoSum(new int[]{2,7,11,15},9),new int[]{0,1}); assert java.util.Arrays.equals(Solution.twoSum(new int[]{1,1,3},4),new int[]{0,2});' },
    { name: 'distinct_indices_and_ties', body: 'assert Solution.twoSum(new int[]{2},4).length==0; assert java.util.Arrays.equals(Solution.twoSum(new int[]{2,2},4),new int[]{0,1}); assert java.util.Arrays.equals(Solution.twoSum(new int[]{1,3,2,2},4),new int[]{0,1}); assert Solution.twoSum(new int[]{},0).length==0;' },
    { name: 'wide_arithmetic', body: 'assert java.util.Arrays.equals(Solution.twoSum(new int[]{Integer.MIN_VALUE,Integer.MAX_VALUE},-1),new int[]{0,1}); assert java.util.Arrays.equals(Solution.twoSum(new int[]{Integer.MAX_VALUE,Integer.MAX_VALUE},4294967294L),new int[]{0,1}); assert Solution.twoSum(new int[]{1,-1},Long.MAX_VALUE).length==0; assert Solution.twoSum(new int[]{1,-1},Long.MIN_VALUE).length==0;' },
  ],
  'java-longest-unique': [
    { name: 'window_never_moves_backward', body: 'assert Solution.longestUnique("abba")==2; assert Solution.longestUnique("pwwkew")==3; assert Solution.longestUnique("abcabcbb")==3;' },
    { name: 'unicode_code_point_positions', body: 'assert Solution.longestUnique("🦀a🦀b")==3; assert Solution.longestUnique("éé")==1; assert Solution.longestUnique("🦀🦀")==1;' },
    { name: 'empty_and_repeated', body: 'assert Solution.longestUnique("")==0; assert Solution.longestUnique("aaaa")==1; assert Solution.longestUnique("abcd")==4;' },
  ],
  'java-merge-sort': [
    { name: 'duplicates_and_negatives', body: 'assert java.util.Arrays.equals(Solution.mergeSort(new int[]{5,1,4,1,-2}),new int[]{-2,1,1,4,5}); assert java.util.Arrays.equals(Solution.mergeSort(new int[]{Integer.MAX_VALUE,0,Integer.MIN_VALUE}),new int[]{Integer.MIN_VALUE,0,Integer.MAX_VALUE});' },
    { name: 'preserve_input_and_boundaries', body: 'int[] values={3,1,2}; assert java.util.Arrays.equals(Solution.mergeSort(values),new int[]{1,2,3}); assert java.util.Arrays.equals(values,new int[]{3,1,2}); assert Solution.mergeSort(new int[]{}).length==0; assert Solution.mergeSort(new int[]{7})[0]==7;' },
    { name: 'larger_reverse_input', body: 'int[] values=new int[4096]; for(int i=0;i<values.length;i++) values[i]=values.length-1-i; int[] result=Solution.mergeSort(values); assert result.length==values.length; for(int i=0;i<result.length;i++) assert result[i]==i;' },
  ],
  'java-coin-change': [
    { name: 'greedy_counterexample', body: 'assert Solution.minimumCoins(new int[]{1,3,4},6)==2; assert Solution.minimumCoins(new int[]{1,2,5},11)==3;' },
    { name: 'unreachable_and_zero', body: 'assert Solution.minimumCoins(new int[]{2},3)==-1; assert Solution.minimumCoins(new int[]{},0)==0; assert Solution.minimumCoins(new int[]{},4)==-1;' },
    { name: 'ignore_nonpositive_and_large_coins', body: 'assert Solution.minimumCoins(new int[]{-1,0,2,2,4,Integer.MAX_VALUE},6)==2; assert Solution.minimumCoins(new int[]{0},1)==-1; assert Solution.minimumCoins(new int[]{1},10000)==10000;' },
  ],
  'java-union-find': [
    { name: 'separate_components', body: 'assert Solution.componentCount(5,new int[][]{{0,1},{1,2},{3,4}})==2; assert Solution.componentCount(3,new int[][]{})==3; assert Solution.componentCount(0,new int[][]{})==0;' },
    { name: 'redundant_edges_and_cycles', body: 'assert Solution.componentCount(4,new int[][]{{0,1},{1,0},{0,0},{2,3},{1,2},{3,0}})==1;' },
    { name: 'invalid_vertex', body: 'for(int[][] edges:new int[][][]{{{0,3}},{{-1,0}}}) { boolean rejected=false; try { Solution.componentCount(3,edges); } catch(IllegalArgumentException expected) { rejected=true; } assert rejected; } boolean rejected=false; try { Solution.componentCount(-1,new int[][]{}); } catch(IllegalArgumentException expected) { rejected=true; } assert rejected;' },
    { name: 'connected_chain', body: 'int[][] edges=new int[2047][2]; for(int i=1;i<2048;i++) edges[i-1]=new int[]{i-1,i}; assert Solution.componentCount(2048,edges)==1;' },
  ],
}
