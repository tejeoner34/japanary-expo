import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import ProtectedRoute from '@/auth/components/ProtectedRoute';
import FlashCardsModuleLayout from '@/flash-cards/layout/FlashCardsModuleLayout';
import CustomText from '@/common/components/ui/CustomText';
import { Button, Spinner } from '@/common/components/ui';
import CustomDropdownMenu from '@/common/components/ui/CustomDropdownMenu';
import { DeckForm } from '@/flash-cards/components/ui/DeckForm';
import DeckItem from '@/flash-cards/components/ui/DeckItem';
import FlashCardForm from '@/flash-cards/components/ui/FlashCardForm';
import { useFlashCardsContext } from '@/flash-cards/hooks/useFlashCardsContext';
import { DeckModel } from '@/flash-cards/domain/models/deck.model';
import { FlashCard } from '@/flash-cards/domain/models/flashCards.model';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const EMPTY_FLASH_CARD = { front: '', back: '', deckId: '', imagesUrl: [] } as FlashCard;

type GlyphProps = {
  children: string;
};

function Glyph({ children }: GlyphProps) {
  const theme = useTheme();
  return <Text style={{ color: theme.text, fontSize: 18, fontWeight: '600' }}>{children}</Text>;
}

export default function DecksPage() {
  const router = useRouter();
  const [isDeckFormVisible, setIsDeckFormVisible] = useState(false);
  const [isFlashCardFormVisible, setIsFlashCardFormVisible] = useState(false);
  const {
    isLoading,
    isRefreshing,
    decks,
    createDeck,
    editDeck,
    deleteDeck,
    createFlashCard,
    refetchDecks,
  } = useFlashCardsContext();

  const handleNavigation = (deck: DeckModel) => {
    if (deck.cards.pendingStudyAmount === 0) return;
    router.push(`/decks/study/${deck.id}`);
  };

  const dropdownMenuItems = [
    {
      name: 'Create new flash card',
      icon: <Glyph>▤</Glyph>,
      action: () => setIsFlashCardFormVisible(true),
    },
    {
      name: 'Create new deck',
      icon: <Glyph>▦</Glyph>,
      action: () => setIsDeckFormVisible(true),
    },
  ];

  useFocusEffect(
    useCallback(() => {
      refetchDecks();
    }, [refetchDecks])
  );

  if (isLoading) {
    return <Spinner size="large" />;
  }

  return (
    <ProtectedRoute>
      <FlashCardsModuleLayout onRefresh={refetchDecks} refreshing={isRefreshing}>
        <CustomText tag="h1" text="Your decks" />
        <View style={styles.decks}>
          {decks.map((deck) => (
            <DeckItem
              deck={deck}
              key={deck.id}
              onClick={handleNavigation}
              onDelete={deleteDeck}
              onEdit={editDeck}
            />
          ))}
        </View>

        <View style={styles.fab}>
          <CustomDropdownMenu items={dropdownMenuItems}>
            <Button variant="primary">
              <Text style={{ color: '#ffffff', fontSize: 20, fontWeight: '600' }}>＋</Text>
            </Button>
          </CustomDropdownMenu>
        </View>

        {decks.length > 0 && (
          <>
            <DeckForm
              isVisible={isDeckFormVisible}
              onCloseVisibility={() => setIsDeckFormVisible(false)}
              onSubmit={createDeck}
            />
            <FlashCardForm
              availableDecks={decks}
              isVisible={isFlashCardFormVisible}
              onCloseVisibility={() => setIsFlashCardFormVisible(false)}
              onSubmit={createFlashCard}
              flashCardToEdit={EMPTY_FLASH_CARD}
            />
          </>
        )}
      </FlashCardsModuleLayout>
    </ProtectedRoute>
  );
}

const styles = StyleSheet.create({
  decks: {
    width: '100%',
    maxWidth: 640,
    gap: Spacing.three,
  },
  fab: {
    position: 'absolute',
    right: Spacing.four,
    bottom: Spacing.five,
  },
});