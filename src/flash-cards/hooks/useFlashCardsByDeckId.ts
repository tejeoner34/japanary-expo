import { useQuery } from '@tanstack/react-query';
import { FlashCardModel } from '../domain/models/flashCards.model';
import { FlashCardRepository } from '../domain/repositories/flashCardRepository';
import { createDefaultFlashCardRepository } from '../infrastructure/repositories/createFlashCardRepository';
import { useAuth } from '@/auth/hooks/useAuth';

const defaultRepository = createDefaultFlashCardRepository();

export function useFlashCardsByDeckId(
  deckId: string,
  enabled: boolean = true,
  repository: FlashCardRepository = defaultRepository
) {
  const { isUserLogged, userData } = useAuth();
  const {
    data: flashCards = [],
    isFetching,
    isFetched,
  } = useQuery<FlashCardModel[]>({
    queryKey: ['flashcards', deckId],
    queryFn: () => repository.getFlashCards(deckId),
    enabled: !!deckId && enabled && isUserLogged && !!userData,
  });
  return {
    flashCards,
    isFetching,
    isFetched,
  };
}