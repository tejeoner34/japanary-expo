import { Button } from '@/common/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/common/components/ui/dialog';

type ConfirmationDialogProps = {
  isVisible: boolean;
  onCloseVisibility: () => void;
  onSubmit: () => void;
  titleText: string;
};

export default function ConfirmationDialog({
  isVisible,
  titleText,
  onSubmit,
  onCloseVisibility,
}: ConfirmationDialogProps) {
  const handleClose = () => onCloseVisibility();
  const handleSubmit = () => {
    onSubmit();
    onCloseVisibility();
  };

  return (
    <Dialog open={isVisible} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{titleText}</DialogTitle>
          <DialogDescription />
        </DialogHeader>
        <DialogFooter>
          <Button variant="destructive" onPress={handleSubmit}>
            Confirm
          </Button>
          <Button variant="outline" onPress={handleClose}>
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}