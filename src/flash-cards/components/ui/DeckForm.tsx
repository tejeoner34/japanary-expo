import { useState } from 'react';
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
} from '@/common/components/ui';
import { DeckModel, Deck } from '@/flash-cards/domain/models/deck.model';
import { Spacing } from '@/constants/theme';

interface DeckFormProps {
  deck?: DeckModel;
  isVisible: boolean;
  mode?: 'create' | 'edit';
  onCloseVisibility: () => void;
  onSubmit: (newDeck: DeckModel) => void;
}

export function DeckForm({
  deck,
  isVisible,
  mode = 'create',
  onCloseVisibility,
  onSubmit,
}: DeckFormProps) {
  const [form, setForm] = useState({
    name: deck?.name || '',
    description: deck?.description || '',
  });
  const isValidForm = form.name.trim() !== '';

  const handleSubmit = () => {
    if (!isValidForm) return;
    onSubmit(
      new Deck({
        name: form.name,
        description: form.description,
        cards: deck?.cards,
        id: deck?.id,
        isDefault: deck?.isDefault,
      })
    );
    onCloseVisibility();
  };

  const titleText = mode === 'create' ? 'New deck' : 'Edit deck';

  return (
    <Dialog open={isVisible} onOpenChange={onCloseVisibility}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{titleText}</DialogTitle>
          <DialogDescription />
        </DialogHeader>
        <View style={styles.fields}>
          <View style={styles.field}>
            <Label>Name</Label>
            <Input
              value={form.name}
              onChangeText={(name) => setForm({ ...form, name })}
              placeholder="Kanji level..."
            />
          </View>
          <View style={styles.field}>
            <Label>Description</Label>
            <Input
              value={form.description}
              onChangeText={(description) => setForm({ ...form, description })}
              placeholder="This deck is used for..."
            />
          </View>
        </View>
        <DialogFooter>
          <Button disabled={!isValidForm} onPress={handleSubmit}>
            Create Deck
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
});