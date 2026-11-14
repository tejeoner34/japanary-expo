import { StyleSheet, View } from 'react-native';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/common/components/ui';
import CustomText from '@/common/components/ui/CustomText';
import { FlashCardModel } from '@/flash-cards/domain/models/flashCards.model';
import { Spacing } from '@/constants/theme';

type FlashCardDetailDialogProps = {
  flashCard: FlashCardModel;
  isVisible: boolean;
  onCloseVisibility: () => void;
};

export default function FlashCardDetailDialog({
  flashCard,
  isVisible,
  onCloseVisibility,
}: FlashCardDetailDialogProps) {
  return (
    <Dialog open={isVisible} onOpenChange={onCloseVisibility}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{flashCard.front}</DialogTitle>
          <DialogDescription />
        </DialogHeader>
        <View style={styles.content}>
          <CustomText tag="p" text={flashCard.back} />
        </View>
      </DialogContent>
    </Dialog>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: Spacing.three,
  },
});