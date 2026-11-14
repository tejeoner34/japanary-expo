import { StyleSheet, Text, View } from 'react-native';
import { Skeleton } from '@/common/components/ui';
import { ExampleSentence } from '../models/searchResult';
import CustomText from '@/common/components/ui/CustomText';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface Props {
  exampleSentences: ExampleSentence[];
  isLoading: boolean;
}

const SkeletonSampleSentence = ({ skeletonNumber = 4 }: { skeletonNumber?: number }) => (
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

export default function SampleSentenceSection({ exampleSentences, isLoading }: Props) {
  const theme = useTheme();
  if (isLoading) {
    return <SkeletonSampleSentence />;
  }

  return (
    <View style={styles.container}>
      <CustomText
        tag="h3"
        text={exampleSentences.length ? 'Sample Sentences' : 'No Sample Sentences :('}
      />
      <View style={styles.sentences}>
        {exampleSentences.map((sentence, index) => (
          <View key={index} style={styles.sentence}>
            <View style={styles.japaneseLine}>
              {sentence.japanese.map(({ furigana, word }, wordIndex) => (
                <View key={wordIndex} style={styles.wordGroup}>
                  <Text style={{ color: theme.text }}>{word}</Text>
                  {furigana ? (
                    <Text style={[styles.furigana, { color: theme.textSecondary }]}>{furigana}</Text>
                  ) : null}
                </View>
              ))}
            </View>
            <Text style={{ color: theme.textSecondary }}>{sentence.english}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    gap: Spacing.four,
    padding: Spacing.four,
  },
  sentences: {
    gap: Spacing.five,
  },
  sentence: {
    paddingBottom: Spacing.two,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    gap: Spacing.one,
  },
  japaneseLine: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  wordGroup: {
    alignItems: 'center',
    marginRight: Spacing.one,
  },
  furigana: {
    fontSize: 10,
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