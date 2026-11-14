import { StyleSheet, View } from 'react-native';
import { SearchResult } from '../models/searchResult';
import SearchResultItem from './SearchResultItem';
import { Skeleton } from '@/common/components/ui';
import { Spacing } from '@/constants/theme';

type SearchResultsListProps = {
  searchResultsList: SearchResult[];
  isLoading: boolean;
};

const SkeletonSearchResultItem = ({ skeletonNumber = 4 }: { skeletonNumber?: number }) => (
  <View>
    {Array.from({ length: skeletonNumber }).map((_, index) => (
      <View key={index} style={styles.skeletonItem}>
        <Skeleton style={styles.skeletonLineHalf} />
        <View style={styles.skeletonLines}>
          <Skeleton style={styles.skeletonLine} />
          <Skeleton style={styles.skeletonLine} />
          <Skeleton style={styles.skeletonLine} />
        </View>
      </View>
    ))}
  </View>
);

export default function SearchResultsList({
  searchResultsList,
  isLoading,
}: SearchResultsListProps) {
  return (
    <View>
      {isLoading ? (
        <SkeletonSearchResultItem />
      ) : (
        <View style={styles.list}>
          {searchResultsList.map((result, index) => (
            <SearchResultItem key={index} searchItem={result} />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: Spacing.three,
  },
  skeletonItem: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
  skeletonLineHalf: {
    height: 20,
    width: '50%',
  },
  skeletonLines: {
    gap: Spacing.two,
  },
  skeletonLine: {
    height: 14,
    alignSelf: 'stretch',
  },
});