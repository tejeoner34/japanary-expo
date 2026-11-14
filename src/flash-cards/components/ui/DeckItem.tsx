import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import CustomDropdownMenu from '@/common/components/ui/CustomDropdownMenu';
import { DeckModel } from '@/flash-cards/domain/models/deck.model';
import { DeckForm } from './DeckForm';
import ConfirmationDialog from '@/common/components/ui/ConfirmationDialog';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface DeckItemProps {
  deck: DeckModel;
  onClick: (deck: DeckModel) => void;
  onDelete: (deck: DeckModel) => void;
  onEdit: (deck: DeckModel) => void;
}

export default function DeckItem({ deck, onClick, onDelete, onEdit }: DeckItemProps) {
  const theme = useTheme();
  const router = useRouter();
  const [isDeckFormVisible, setIsDeckFormVisible] = useState(false);
  const [isDeleteDeckDialogVisible, setIsDeleteDeckDialogVisible] = useState(false);

  const dropdownMenuItems = [
    {
      name: 'Edit deck',
      icon: <Text style={[styles.glyph, { color: theme.text }]}>✎</Text>,
      action: () => setIsDeckFormVisible(true),
    },
    {
      name: 'Delete deck',
      icon: <Text style={[styles.glyph, { color: theme.text }]}>✕</Text>,
      action: () => setIsDeleteDeckDialogVisible(true),
    },
    {
      name: 'See flashcards',
      icon: <Text style={[styles.glyph, { color: theme.text }]}>▤</Text>,
      action: () => router.push(`/decks/cards/${deck.id}`),
    },
  ];

  return (
    <>
      <Pressable
        accessibilityRole="button"
        onPress={() => onClick(deck)}
        style={[styles.row, { backgroundColor: theme.backgroundTertiary }]}>
        <View style={styles.info}>
          <Text style={[styles.name, { color: theme.text }]}>{deck.name}</Text>
          <Text style={[styles.description, { color: theme.text, opacity: 0.8 }]}>
            {deck.description}
          </Text>
        </View>
        <View style={styles.actions}>
          <Text style={[styles.study, { color: theme.text }]}>
            Study: {String(deck.cards.pendingStudyAmount)}
          </Text>
          <Pressable hitSlop={8}>
            <CustomDropdownMenu items={dropdownMenuItems}>
              <View style={styles.moreButton}>
                <Text style={{ color: theme.text }}>⋮</Text>
              </View>
            </CustomDropdownMenu>
          </Pressable>
        </View>
      </Pressable>
      <ConfirmationDialog
        titleText="Confirm Delete Deck"
        isVisible={isDeleteDeckDialogVisible}
        onCloseVisibility={() => setIsDeleteDeckDialogVisible(false)}
        onSubmit={() => onDelete(deck)}
      />
      <DeckForm
        isVisible={isDeckFormVisible}
        mode="edit"
        deck={deck}
        onCloseVisibility={() => setIsDeckFormVisible(false)}
        onSubmit={onEdit}
      />
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.one,
    padding: Spacing.three,
    borderRadius: Spacing.two,
  },
  info: {
    flexShrink: 1,
    gap: Spacing.half,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  study: {
    fontSize: 14,
  },
  moreButton: {
    padding: Spacing.one,
  },
  glyph: {
    fontSize: 14,
    marginRight: Spacing.one,
  },
});