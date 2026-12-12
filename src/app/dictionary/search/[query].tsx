import { useEffect, useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import DictionaryModuleLayout from '@/dictionary/layout/DictionaryModuleLayout';
import { useDictionaryContext } from '@/dictionary/hooks/useDictionaryContext';
import CustomText from '@/common/components/ui/CustomText';
import SearchResultsList from '@/dictionary/components/SearchResultsList';
import SampleSentenceSection from '@/dictionary/components/SampleSentenceSection';
import Form from '@/dictionary/components/Form';
import { RefreshableScrollView } from '@/common/components/ui';
import { Spacing } from '@/constants/theme';

export default function SearchResultsScreen() {
  const router = useRouter();
  const { query } = useLocalSearchParams<{ query: string }>();
  const [refreshing, setRefreshing] = useState(false);

  const {
    searchWord,
    sampleSentences,
    searchedWordResult,
    isSampleSentenceLoading,
    isSearchWordLoading,
    refreshSearch,
  } = useDictionaryContext();

  const showNoResultsTpl = !searchedWordResult.length && !isSearchWordLoading;

  const handleSearch = (word: string) => {
    router.push(`/dictionary/search/${word}`);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refreshSearch();
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (query) {
      searchWord(query);
    }
  }, [query, searchWord]);

  return (
    <DictionaryModuleLayout
      searchBar={<Form onSubmit={handleSearch} value={query} hasDeleteAction />}>
      <RefreshableScrollView
        onRefresh={handleRefresh}
        refreshing={refreshing}
        style={styles.results}
        contentContainerStyle={styles.resultsContent}>
        {showNoResultsTpl ? (
          <View style={styles.noResults}>
            <CustomText tag="h2" text="No Results Found" />
          </View>
        ) : (
          <>
            <View style={styles.meanings}>
              <CustomText tag="h3" text="Meanings" />
              <SearchResultsList
                searchResultsList={searchedWordResult}
                isLoading={isSearchWordLoading}
              />
            </View>

            <View style={styles.sentences}>
              <SampleSentenceSection
                exampleSentences={sampleSentences}
                isLoading={isSampleSentenceLoading}
              />
            </View>
          </>
        )}
      </RefreshableScrollView>
    </DictionaryModuleLayout>
  );
}

const styles = StyleSheet.create({
  noResults: {
    marginTop: Spacing.five,
  },
  results: {
    alignSelf: 'stretch',
  },
  resultsContent: {
    flexGrow: 1,
    gap: Spacing.four,
    paddingBottom: Spacing.five,
  },
  meanings: {
    flex: 1,
    gap: Spacing.two,
  },
  sentences: {
    flex: 1,
  },
});
