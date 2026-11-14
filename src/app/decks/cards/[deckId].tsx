import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import ProtectedRoute from '@/auth/components/ProtectedRoute';
import FlashCardsModuleLayout from '@/flash-cards/layout/FlashCardsModuleLayout';
import CustomText from '@/common/components/ui/CustomText';
import FlashCardDetailDialog from '@/flash-cards/components/ui/FlashCardDetailDialog';
import { FlashCardModel } from '@/flash-cards/domain/models/flashCards.model';
import { Input } from '@/common/components/ui';
import { useFilterFlashCards } from '@/flash-cards/hooks/useFilterFlashCards';
import { useFlashCardsByDeckId } from '@/flash-cards/hooks/useFlashCardsByDeckId';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function SeeFlashcardsPage() {
  const theme = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const [chosenCard, setChosenCard] = useState<FlashCardModel>({} as FlashCardModel);
  const { deckId } = useLocalSearchParams<{ deckId: string }>();
  const { flashCards, isFetching, isFetched } = useFlashCardsByDeckId(deckId || '');
  const { onFilter, filteredCards } = useFilterFlashCards(flashCards);

  const toggleVisibility = () => setIsVisible(!isVisible);
  const onCardClick = (flashCard: FlashCardModel) => {
    setChosenCard(flashCard);
    toggleVisibility();
  };

  if (isFetching || (deckId && !isFetched)) {
    return (
      <ProtectedRoute>
        <FlashCardsModuleLayout>
          <CustomText tag="h2" text="Loading..." />
        </FlashCardsModuleLayout>
      </ProtectedRoute>
    );
  }
  if (!flashCards.length) {
    return (
      <ProtectedRoute>
        <FlashCardsModuleLayout>
          <CustomText tag="h2" text="No flash cards found" />
        </FlashCardsModuleLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <FlashCardsModuleLayout>
        <CustomText tag="h2" text="All flash cards" />
        <Input placeholder="Filter value..." onChangeText={onFilter} />
        <ScrollView style={styles.grid} contentContainerStyle={styles.gridContent}>
          {filteredCards.map((flashCard) => (
            <Pressable
              key={flashCard.id}
              onPress={() => onCardClick(flashCard)}
              style={[
                styles.card,
                { backgroundColor: theme.backgroundElement, borderColor: theme.border },
              ]}>
              <View style={styles.cardInner}>
                <Text style={[styles.cardFront, { color: theme.text }]}>{flashCard.front}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <FlashCardDetailDialog
          isVisible={isVisible}
          onCloseVisibility={toggleVisibility}
          flashCard={chosenCard}
        />
      </FlashCardsModuleLayout>
    </ProtectedRoute>
  );
}

const styles = StyleSheet.create({
  grid: {
    alignSelf: 'stretch',
  },
  gridContent: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
    paddingVertical: Spacing.three,
  },
  card: {
    width: '48%',
    borderWidth: 1,
    borderRadius: Spacing.two,
    padding: Spacing.three,
  },
  cardInner: {
    alignItems: 'center',
  },
  cardFront: {
    fontSize: 14,
  },
});