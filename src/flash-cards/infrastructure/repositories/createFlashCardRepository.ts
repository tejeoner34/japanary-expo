import { FirebaseFlashCardDataSourceImpl } from '@/flash-cards/infrastructure/datasource/firebaseFlashCardDataSource.impl';
import { LocalFlashCardDataSourceImpl } from '@/flash-cards/infrastructure/datasource/localFlashCardDataSource.impl';
import { FlashCardRepository } from '@/flash-cards/domain/repositories/flashCardRepository';
import { initializeRepository } from './flashCardRepository.impl';

/**
 * Uses the local datasource when no Firebase credentials are configured,
 * so the app can run without external services.
 */
export const createDefaultFlashCardRepository = (): FlashCardRepository => {
  const apiKey = process.env.EXPO_PUBLIC_FIREBASE_API_KEY;
  const useMock = !apiKey || apiKey.startsWith('your-');
  return initializeRepository(
    useMock ? new LocalFlashCardDataSourceImpl() : new FirebaseFlashCardDataSourceImpl()
  );
};