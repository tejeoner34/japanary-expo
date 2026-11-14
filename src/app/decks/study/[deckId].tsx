import { useEffect, useMemo } from 'react';
import { Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import ProtectedRoute from '@/auth/components/ProtectedRoute';
import FlashCardsModuleLayout from '@/flash-cards/layout/FlashCardsModuleLayout';
import { useFlashCardsContext } from '@/flash-cards/hooks/useFlashCardsContext';
import StudyFlashCard from '@/flash-cards/components/ui/StudyFlashCard.component';
import { useTheme } from '@/hooks/use-theme';

export default function StudyPage() {
  const theme = useTheme();
  const router = useRouter();
  const { deckId } = useLocalSearchParams<{ deckId: string }>();
  const { decks } = useFlashCardsContext();
  const deck = useMemo(() => decks.find((deck) => deck.id === deckId), [deckId, decks]);

  useEffect(() => {
    if (deck && deck.cards.pendingStudyAmount <= 0) {
      router.replace('/decks');
    }
  }, [deck, router]);

  if (!deck || deck.cards.pendingStudyAmount <= 0) {
    return (
      <ProtectedRoute>
        <FlashCardsModuleLayout>
          <Text style={{ color: theme.text }}>Deck not found</Text>
        </FlashCardsModuleLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <FlashCardsModuleLayout>
        <StudyFlashCard cardsToStudy={deck.cards.pedingStudyCards} />
      </FlashCardsModuleLayout>
    </ProtectedRoute>
  );
}