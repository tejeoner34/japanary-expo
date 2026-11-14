import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import WordMeaningItem from './WordMeaningItem';
import { Badge, Button } from '@/common/components/ui';
import { SearchResult } from '../models/searchResult';
import FlashCardForm from '@/flash-cards/components/ui/FlashCardForm';
import { useCreateCardFromDictionary } from '../hooks/useCreateCardFromDictionary';
import { useAuth } from '@/auth/hooks/useAuth';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type SearchResultItemProps = {
  searchItem: SearchResult;
};

export default function SearchResultItem({
  searchItem: { slug, japaneseReadings, isCommon, jlptLevels, senses },
}: SearchResultItemProps) {
  const theme = useTheme();
  const router = useRouter();
  const { isFormVisible, openForm, handleCreateFlashCard, decks, newCardData, closeForm } =
    useCreateCardFromDictionary({ slug, japaneseReadings, isCommon, jlptLevels, senses });
  const { isUserLogged } = useAuth();

  const handleCreateCardClick = () => {
    if (isUserLogged) {
      openForm();
      return;
    }
    router.push('/auth/login');
  };

  const showCreateCardButton = decks.length > 0 || !isUserLogged;

  return (
    <View style={styles.container}>
      <View style={styles.column}>
        <View style={styles.header}>
          <Text style={[styles.slug, { color: theme.text }]}>
            {slug}
            {japaneseReadings[0]?.reading ? (
              <Text style={[styles.reading, { color: theme.textSecondary }]}>
                {'\n'}
                {japaneseReadings[0].reading}
              </Text>
            ) : null}
          </Text>
          <Badge variant="default">{isCommon ? 'Common' : 'Not common'}</Badge>
          {jlptLevels.map((level, index) => (
            <Badge key={index} variant="outline">
              {level}
            </Badge>
          ))}
        </View>

        <WordMeaningItem senses={senses} />
        {showCreateCardButton ? (
          <Button variant="primary" size="sm" onPress={handleCreateCardClick}>
            Create Card
          </Button>
        ) : null}
      </View>

      <FlashCardForm
        isVisible={isFormVisible}
        onSubmit={handleCreateFlashCard}
        availableDecks={decks}
        onCloseVisibility={closeForm}
        flashCardToEdit={newCardData}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.four,
    padding: Spacing.three,
    borderBottomWidth: 2,
    borderBottomColor: '#ccc',
  },
  column: {
    flexDirection: 'column',
    gap: Spacing.two,
  },
  header: {
    flexDirection: 'column',
    gap: Spacing.one,
  },
  slug: {
    fontSize: 22,
    fontWeight: '600',
  },
  reading: {
    fontSize: 12,
    fontWeight: '400',
  },
});