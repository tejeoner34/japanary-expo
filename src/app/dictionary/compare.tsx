import { ScrollView, StyleSheet, View } from 'react-native';
import DictionaryModuleLayout from '@/dictionary/layout/DictionaryModuleLayout';
import CustomText from '@/common/components/ui/CustomText';
import MultiWordForm from '@/dictionary/components/MultiWordForm';
import { useDictionary } from '@/dictionary/hooks/useDictionary';
import { Button, Spinner } from '@/common/components/ui';
import { Spacing } from '@/constants/theme';

export default function WordComparison() {
  const { searchCompareWords, compareResponse, isCompareWordsLoading, resetCompareResponse } =
    useDictionary();

  const handleCompare = (words: string[]) => {
    searchCompareWords(words);
  };

  const handleReset = () => {
    resetCompareResponse();
  };

  return (
    <DictionaryModuleLayout>
      <View style={styles.formWrapper}>
        <MultiWordForm onSubmit={handleCompare} />
      </View>

      {isCompareWordsLoading && (
        <View style={styles.centerWrapper}>
          <Spinner size="large">
            <CustomText tag="p" text="Comparing words..." />
          </Spinner>
        </View>
      )}

      {compareResponse && !isCompareWordsLoading && (
        <ScrollView style={styles.result}>
          <View style={styles.resultHeader}>
            <CustomText tag="h1" text="Comparison Results" />
            <Button variant="default" onPress={handleReset}>
              Back
            </Button>
          </View>
          <CustomText tag="p" text={compareResponse} styles={{ lineHeight: 22 }} />
        </ScrollView>
      )}

      {!compareResponse && !isCompareWordsLoading && (
        <View style={styles.emptyTexts}>
          <CustomText tag="h1" text="Words comparison" />
          <CustomText
            tag="p"
            text="Compare different words to understand their differences and similarities. Ex: 辞書 vs 辞典"
            styles={{ textAlign: 'center' }}
          />
        </View>
      )}
    </DictionaryModuleLayout>
  );
}

const styles = StyleSheet.create({
  formWrapper: {
    alignSelf: 'stretch',
  },
  centerWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTexts: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.three,
  },
  result: {
    alignSelf: 'stretch',
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: Spacing.four,
  },
});