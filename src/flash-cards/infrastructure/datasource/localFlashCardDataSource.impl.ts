import { storage } from '@/common/config/storage';
import { FlashCardDataSource } from '@/flash-cards/domain/datasource/flashCardDataSource';
import { FlashCardModel } from '@/flash-cards/domain/models/flashCards.model';
import { Deck, DeckModel } from '@/flash-cards/domain/models/deck.model';

const DECKS_KEY = 'decks';

export class LocalFlashCardDataSourceImpl implements FlashCardDataSource {
  setDefaultDeck(deckId: string, decks: DeckModel[]): Promise<DeckModel[]> {
    console.log(deckId, decks);
    throw new Error('Method not implemented.');
  }
  async sincronizeDeck(deck: DeckModel): Promise<void> {
    console.log(deck);
    throw new Error('Method not implemented.');
  }
  async createFlashCard(flashCard: FlashCardModel): Promise<DeckModel[]> {
    const decks = await this.getDecks();
    const deck = decks.find((deck) => deck.id === flashCard.deckId);

    if (!deck) {
      throw new Error('Deck not found');
    }

    deck.addFlashCard(flashCard);
    await storage.setItem(DECKS_KEY, decks);
    return decks;
  }

  async editFlashCard(flashCard: FlashCardModel): Promise<DeckModel[]> {
    const decks = await this.getDecks();
    const deck = decks.find((deck) => deck.id === flashCard.deckId);
    if (!deck) {
      throw new Error('Deck not found');
    }
    deck.updateFlashCard(flashCard);

    await storage.setItem(DECKS_KEY, decks);
    return decks;
  }

  async updateFlashCardRevision(updatedFlashCard: FlashCardModel): Promise<void> {
    const rawDecks = (await storage.getItem<DeckModel[]>(DECKS_KEY)) ?? [];
    const decks: DeckModel[] = rawDecks.map((deck: DeckModel) => {
      return new Deck(deck);
    });
    const deck = decks.find((deck) => deck.id === updatedFlashCard.deckId);
    if (!deck) {
      throw new Error('Deck not found');
    }
    deck.updateFlashCard(updatedFlashCard);
    await storage.setItem(DECKS_KEY, decks);
  }

  async getFlashCards(deckId: string): Promise<FlashCardModel[]> {
    console.log(deckId);
    const storedCards = await storage.getItem<FlashCardModel[]>('flashcards');
    return storedCards ?? [];
  }

  async deleteFlashCard(flashCard: FlashCardModel): Promise<DeckModel[]> {
    const { deck, decks } = await this._getFlashCardDeckAndDecks(flashCard);
    deck.deleteFlashCard(flashCard);
    await storage.setItem(DECKS_KEY, decks);
    return decks;
  }

  async getDecks(): Promise<DeckModel[]> {
    const rawDecks = (await storage.getItem<DeckModel[]>(DECKS_KEY)) ?? [];
    const storedDecks: DeckModel[] = rawDecks.map((deck: DeckModel) => {
      return new Deck(deck);
    });
    if (!storedDecks.length) {
      const defaultDeck = Deck.createDefaultDeck();
      await this.createDeck(defaultDeck);
      return [defaultDeck];
    }
    return storedDecks;
  }

  async createDeck(deck: DeckModel): Promise<DeckModel[]> {
    const storedDecks: DeckModel[] = (await storage.getItem<DeckModel[]>(DECKS_KEY)) ?? [];
    storedDecks.push(deck);
    await storage.setItem(DECKS_KEY, storedDecks);
    return storedDecks;
  }

  async editDeck(editedDeck: DeckModel): Promise<DeckModel[]> {
    const storedDecks: DeckModel[] = await this.getDecks();
    const deck = storedDecks.find((storedDeck) => storedDeck.id === editedDeck.id);
    if (!deck) {
      throw new Error('Deck not found');
    }
    deck.editDeck(editedDeck);
    await storage.setItem(DECKS_KEY, storedDecks);
    return storedDecks;
  }

  async deleteDeck(deck: DeckModel): Promise<DeckModel[]> {
    const storedDecks: DeckModel[] = (await storage.getItem<DeckModel[]>(DECKS_KEY)) ?? [];
    const filteredDecks = storedDecks.filter((storedDeck) => storedDeck.id !== deck.id);
    await storage.setItem(DECKS_KEY, filteredDecks);
    return filteredDecks;
  }

  async _getFlashCardDeckAndDecks(
    flashCard: FlashCardModel
  ): Promise<{ deck: DeckModel; decks: DeckModel[] }> {
    const decks = await this.getDecks();
    const deck = decks.find((deck) => deck.id === flashCard.deckId);
    if (!deck) {
      throw new Error('Deck not found');
    }
    return {
      deck,
      decks,
    };
  }
}