import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '@/common/components/ui';
import { Sense } from '../models/searchResult';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type WordMeaningItemProps = {
  senses: Sense[];
};

export default function WordMeaningItem({ senses }: WordMeaningItemProps) {
  const theme = useTheme();
  const router = useRouter();

  const handleSearch = (word: string) => {
    router.push(`/dictionary/search/${word}`);
  };

  return (
    <>
      {senses.map((sense, senseIndex) => (
        <View
          key={senseIndex}
          style={[styles.container, senseIndex !== senses.length - 1 && styles.divider]}>
          <View style={styles.row}>
            <Text style={{ color: theme.text }}>
              <Text style={styles.bold}>Word type: </Text>
              {sense.wordTypes[0]}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={{ color: theme.text }}>
              {`${senseIndex + 1}.`}&nbsp;
              <Text style={styles.bold}>{sense.englishDefinitions.join(', ')}</Text>
            </Text>
          </View>

          {!!sense.tags.length && (
            <Text style={[styles.tags, { color: theme.textSecondary }]}>
              Tags: {sense.tags.map((item) => `${item}, `)}
            </Text>
          )}

          {!!sense.seeAlso.length && (
            <View style={styles.seeAlso}>
              <Text style={{ color: theme.text }}>
                <Text style={styles.bold}>See also: </Text>
              </Text>
              <View style={styles.seeAlsoItems}>
                {sense.seeAlso.map((item) => (
                  <Button key={item} variant="primary" size="sm" onPress={() => handleSearch(item)}>
                    {item}
                  </Button>
                ))}
              </View>
            </View>
          )}
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.three,
    paddingBottom: Spacing.one,
    gap: Spacing.one,
  },
  divider: {
    borderBottomWidth: 2,
    borderBottomColor: '#ccc',
  },
  row: {
    flexDirection: 'row',
  },
  bold: {
    fontWeight: '600',
  },
  tags: {
    fontSize: 12,
  },
  seeAlso: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  seeAlsoItems: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
});