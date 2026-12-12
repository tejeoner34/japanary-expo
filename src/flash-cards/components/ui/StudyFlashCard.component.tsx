import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFlashCardsContext } from '@/flash-cards/hooks/useFlashCardsContext';
import { Button, Spinner } from '@/common/components/ui';
import CustomText from '@/common/components/ui/CustomText';
import { FlashCard, FlashCardModel, Grade } from '@/flash-cards/domain/models/flashCards.model';
import FlashCardForm from './FlashCardForm';
import ConfirmationDialog from '@/common/components/ui/ConfirmationDialog';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const DIFFICULTY_LEVEL_BUTTONS = [
  { name: 'Again', value: Grade.Again },
  { name: 'Hard', value: Grade.Hard },
  { name: 'Medium', value: Grade.Medium },
  { name: 'Easy', value: Grade.Easy },
];

interface StudyFlashCardProps {
  cardsToStudy: FlashCardModel[];
}

export default function StudyFlashCard({ cardsToStudy }: StudyFlashCardProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [currentFlashCard, setCurrentFlashCard] = useState(cardsToStudy[0]);

  const {
    decks,
    editFlashCard,
    updateFlashCardRevision,
    deleteFlashCard,
    sincronizeDeck,
    isEditDeckLoading,
  } = useFlashCardsContext();
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isAnswerVisible, setIsAnswerVisible] = useState(false);
  const [isDeleteFlashcardDialogVisible, setIsDeleteFlashcardDialogVisible] = useState(false);

  const onShowResult = () => {
    setIsAnswerVisible(true);
  };

  const handleSincronizeDeck = () => {
    const deck = decks.find((d) => d.id === currentFlashCard.deckId);
    if (deck) sincronizeDeck(deck);
  };

  const handleDifficultySelection = (grade: Grade) => {
    const updatedCard = FlashCard.updateWithGrade(currentFlashCard, grade);
    updateFlashCardRevision(updatedCard);
    cardsToStudy.shift();
    if (grade === Grade.Again) {
      cardsToStudy.push(updatedCard);
    }
    if (!cardsToStudy.length) {
      const deck = decks.find((d) => d.id === currentFlashCard.deckId);
      if (deck) sincronizeDeck(deck);
      router.replace('/decks');
      return;
    }
    setCurrentFlashCard(cardsToStudy[0]);
    resetComponentState();
  };

  const resetComponentState = () => {
    setIsFormVisible(false);
    setIsAnswerVisible(false);
  };

  const handleDeleteFlashcard = () => {
    deleteFlashCard(currentFlashCard);
    cardsToStudy.shift();
    if (!cardsToStudy.length) {
      router.replace('/decks');
      return;
    }
    setCurrentFlashCard(cardsToStudy[0]);
  };

  const difficultyButtons = () =>
    isAnswerVisible
      ? DIFFICULTY_LEVEL_BUTTONS.map((button) => (
          <Button
            key={button.value}
            variant="secondary"
            onPress={() => handleDifficultySelection(button.value)}
          >
            {button.name}
          </Button>
        ))
      : null;

  const showResultButton = () =>
    !isAnswerVisible && (
      <Button variant="secondary" onPress={onShowResult}>
        Show result
      </Button>
    );

  const imagesTpl = () => (
    <View style={styles.images}>
      {currentFlashCard.imagesUrl?.map((image) => (
        <Image key={image.id} source={{ uri: image.url }} style={styles.image} />
      ))}
    </View>
  );

  if (isEditDeckLoading) return <Spinner />;

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">
        <View style={styles.topBar}>
          <View style={styles.topBarButtons}>
            <Button variant="secondary" onPress={() => setIsFormVisible(true)}>
              Edit
            </Button>
            <Button variant="secondary" onPress={() => setIsDeleteFlashcardDialogVisible(true)}>
              Delete
            </Button>
          </View>
          <View>
            <Text style={{ color: theme.text }}>{cardsToStudy.length}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <CustomText
            tag="p"
            text={currentFlashCard.front}
            styles={{ fontSize: 20, textAlign: 'center' }}
          />
          {isAnswerVisible && (
            <>
              {imagesTpl()}
              <CustomText
                tag="p"
                text={currentFlashCard.back}
                styles={{ fontSize: 20, textAlign: 'center', marginTop: Spacing.five }}
              />
            </>
          )}
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: theme.background,
            borderTopColor: theme.border,
            paddingBottom: Math.max(insets.bottom, Spacing.three),
          },
        ]}>
        <View style={styles.footerActions}>
          {difficultyButtons()}
          {showResultButton()}
          <Button variant="secondary" onPress={handleSincronizeDeck}>
            Update deck
          </Button>
        </View>
      </View>

      <FlashCardForm
        availableDecks={decks}
        isVisible={isFormVisible}
        mode="edit"
        flashCardToEdit={currentFlashCard}
        onCloseVisibility={() => setIsFormVisible(false)}
        onSubmit={editFlashCard}
      />
      <ConfirmationDialog
        isVisible={isDeleteFlashcardDialogVisible}
        onCloseVisibility={() => setIsDeleteFlashcardDialogVisible(false)}
        onSubmit={handleDeleteFlashcard}
        titleText="Confirm delete"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: '100%',
  },
  scroll: {
    flex: 1,
    width: '100%',
  },
  content: {
    flexGrow: 1,
    padding: Spacing.four,
    paddingBottom: Spacing.six,
    gap: Spacing.three,
    alignItems: 'center',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  topBarButtons: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  card: {
    marginTop: Spacing.five,
    alignItems: 'center',
    gap: Spacing.four,
    width: '100%',
  },
  images: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: Spacing.two,
  },
  footer: {
    width: '100%',
    paddingTop: Spacing.three,
    paddingHorizontal: Spacing.four,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  footerActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    gap: Spacing.two,
  },
});
