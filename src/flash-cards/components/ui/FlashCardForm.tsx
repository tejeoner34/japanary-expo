import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  Button,
  Input,
  Label,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Spinner,
  Textarea,
  Checkbox,
} from '@/common/components/ui';
import { DeckModel } from '@/flash-cards/domain/models/deck.model';
import { FlashCard, FlashCardModel } from '@/flash-cards/domain/models/flashCards.model';
import { useDictionaryContext } from '@/dictionary/hooks/useDictionaryContext';
import { useFlashCardsContext } from '@/flash-cards/hooks/useFlashCardsContext';
import { Spacing } from '@/constants/theme';

interface FlashCardFormProps {
  availableDecks: DeckModel[];
  flashCardToEdit?: FlashCardModel;
  isVisible: boolean;
  mode?: 'create' | 'edit';
  onCloseVisibility: () => void;
  onSubmit: (deck: FlashCardModel) => void;
}

type CardFormValue = {
  front: string;
  back: string;
  belongsToDeck: string;
  isDefaultDeck: boolean;
};

export default function FlashCardForm({
  availableDecks,
  flashCardToEdit,
  isVisible,
  mode = 'create',
  onCloseVisibility,
  onSubmit,
}: FlashCardFormProps) {
  const { searchAi, aiResponse, resetAiResponse, isAiResponseLoading } = useDictionaryContext();
  const { getDefaultDeck, setDefaultDeck } = useFlashCardsContext();
  const defaultDeck =
    flashCardToEdit?.deckId || getDefaultDeck()?.id || availableDecks[0]?.id || '';
  const [form, setForm] = useState({
    front: flashCardToEdit?.front || '',
    back: flashCardToEdit?.back || '',
    belongsToDeck: defaultDeck,
    isDefaultDeck: defaultDeck === getDefaultDeck()?.id,
  });

  const [prevEdit, setPrevEdit] = useState(flashCardToEdit);
  if (flashCardToEdit !== prevEdit) {
    setPrevEdit(flashCardToEdit);
    setForm((prev) => ({
      ...prev,
      front: flashCardToEdit?.front || '',
      back: flashCardToEdit?.back || '',
    }));
  }

  const [prevAiResponse, setPrevAiResponse] = useState(aiResponse);
  if (aiResponse !== '' && aiResponse !== prevAiResponse) {
    setPrevAiResponse(aiResponse);
    setForm((prev) => ({ ...prev, back: `${prev.back}\n\n${aiResponse}` }));
  }

  const handleSelectChange = (deckId: string) => {
    setForm((prev) => ({ ...prev, belongsToDeck: deckId, isDefaultDeck: getDefaultDeck()?.id === deckId }));
  };

  const handleCheckboxChange = (value: boolean) => {
    setForm((prev) => ({ ...prev, isDefaultDeck: value }));
    if (value) {
      setDefaultDeck(form.belongsToDeck);
    }
  };

  const isValidForm = form.front.trim() !== '' || form.back.trim() !== '';

  const createCard = (formData: CardFormValue) => {
    const newFlashCardData = new FlashCard({
      front: formData.front,
      back: formData.back,
      deckId: formData.belongsToDeck || availableDecks[0]?.id || '',
      id: flashCardToEdit?.id,
      nextReview: flashCardToEdit?.nextReview,
      imagesUrl: flashCardToEdit?.imagesUrl,
    });
    onSubmit(newFlashCardData);
  };

  const handleSubmit = (formData: CardFormValue) => {
    createCard(formData);
    handleCloseVisibility();
  };

  const resetForm = () => {
    setForm((prev) => ({
      ...prev,
      front: flashCardToEdit?.front || '',
      back: flashCardToEdit?.back || '',
    }));
  };

  const handleCloseVisibility = () => {
    if (mode === 'create') {
      resetForm();
      return;
    }
    onCloseVisibility();
  };

  const titleText = mode === 'create' ? 'New Card' : 'Edit Card';

  useEffect(() => {
    return () => {
      resetAiResponse();
    };
  }, [resetAiResponse]);

  return (
    <Dialog open={isVisible} onOpenChange={onCloseVisibility}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{titleText}</DialogTitle>
          <DialogDescription />
        </DialogHeader>
        <View style={styles.fields}>
          <View style={styles.field}>
            <Label>Deck</Label>
            <Select defaultValue={defaultDeck} onValueChange={handleSelectChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select Deck" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {availableDecks.map((deck) => (
                    <SelectItem key={deck.id || ''} value={deck.id || ''}>
                      {deck.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </View>

          <Checkbox
            checked={form.isDefaultDeck}
            onValueChange={handleCheckboxChange}
            label="Is default deck"
          />

          <View style={styles.field}>
            <Label>Front</Label>
            <Input
              value={form.front}
              onChangeText={(front) => setForm((prev) => ({ ...prev, front }))}
            />
          </View>

          <View style={styles.field}>
            <Label>Back</Label>
            <Textarea
              value={form.back}
              onChangeText={(back) => setForm((prev) => ({ ...prev, back }))}
            />
          </View>

          <View style={styles.moreInfoRow}>
            <Button
              variant="secondary"
              onPress={() => searchAi(form.front)}
              disabled={aiResponse !== '' || isAiResponseLoading}
            >
              More info
            </Button>
            {isAiResponseLoading ? <Spinner size="small" show={true} /> : null}
          </View>
        </View>
        <DialogFooter>
          <Button disabled={!isValidForm} onPress={() => handleSubmit(form)}>
            {mode === 'create' ? 'Create' : 'Save'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const styles = StyleSheet.create({
  fields: {
    gap: Spacing.three,
    paddingVertical: Spacing.three,
  },
  field: {
    gap: Spacing.one,
  },
  moreInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
});