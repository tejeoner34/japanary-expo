import { useEffect, useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import DictionaryModuleLayout from '@/dictionary/layout/DictionaryModuleLayout';
import CustomText from '@/common/components/ui/CustomText';
import { Button, RefreshableScrollView, Spinner } from '@/common/components/ui';
import { useDictionaryContext } from '@/dictionary/hooks/useDictionaryContext';
import Form from '@/dictionary/components/Form';
import { useFlashCardsContext } from '@/flash-cards/hooks/useFlashCardsContext';
import FlashCardForm from '@/flash-cards/components/ui/FlashCardForm';
import { FlashCard } from '@/flash-cards/domain/models/flashCards.model';
import { Spacing } from '@/constants/theme';

export default function MeaningScreen() {
  const router = useRouter();
  const { query } = useLocalSearchParams<{ query?: string }>();

  const { searchMeaning, meaningResult, isMeaningLoading, refreshMeaning } =
    useDictionaryContext();

  const { decks, createFlashCard, getDefaultDeck } = useFlashCardsContext();

  const [isFormVisible, setIsFormVisible] = useState(false);
  const [newCard, setNewCard] = useState<FlashCard | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (query) {
      searchMeaning(query);
    }
  }, [query, searchMeaning]);

  const handleSearch = (word: string) => {
    router.push(`/dictionary/meaning/${word}`);
  };

  const openForm = () => {
    if (!query || !meaningResult) return;
    const card = new FlashCard({
      front: query,
      back: meaningResult,
      deckId: getDefaultDeck()?.id || decks[0]?.id || '',
    });
    setNewCard(card);
    setIsFormVisible(true);
  };

  const handleCreate = (card: FlashCard) => {
    createFlashCard(card);
    setIsFormVisible(false);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refreshMeaning();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <DictionaryModuleLayout searchBar={<Form onSubmit={handleSearch} hasDeleteAction />}>
      <RefreshableScrollView
        onRefresh={handleRefresh}
        refreshing={refreshing}
        style={styles.result}
        contentContainerStyle={styles.resultContent}>
        {!meaningResult && !isMeaningLoading && (
          <View style={styles.emptyTexts}>
            <CustomText tag="h1" text="日本語の意味を見る" />
            <CustomText
              tag="p"
              text="Ask the AI for the meaning in Japanese. Ex: おはようございます"
              styles={{ textAlign: 'center' }}
            />
          </View>
        )}

        {isMeaningLoading && (
          <View style={styles.centerWrapper}>
            <Spinner size="large">
              <CustomText tag="p" text="Fetching meaning..." />
            </Spinner>
          </View>
        )}

        {meaningResult && !isMeaningLoading && (
          <>
            <View style={styles.resultHeader}>
              <CustomText tag="h2" text="Result" />
              <Button variant="default" onPress={openForm}>
                Create Flashcard
              </Button>
            </View>
            <View>
              <CustomText tag="p" text={meaningResult} styles={{ lineHeight: 22 }} />
            </View>
          </>
        )}
      </RefreshableScrollView>

      {isFormVisible && newCard && (
        <FlashCardForm
          isVisible={isFormVisible}
          onCloseVisibility={() => setIsFormVisible(false)}
          onSubmit={handleCreate}
          availableDecks={decks}
          flashCardToEdit={newCard}
        />
      )}
    </DictionaryModuleLayout>
  );
}

const styles = StyleSheet.create({
  emptyTexts: {
    alignItems: 'center',
    gap: Spacing.three,
    marginTop: Spacing.five,
  },
  centerWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  result: {
    alignSelf: 'stretch',
    marginTop: Spacing.four,
  },
  resultContent: {
    flexGrow: 1,
    gap: Spacing.four,
    paddingBottom: Spacing.five,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: Spacing.three,
  },
});