import * as React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { Spacing } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';

const DialogContext = React.createContext<{ onOpenChange?: (open: boolean) => void }>({});

export type DialogProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
};

export function Dialog({ open, onOpenChange, children }: DialogProps) {
  return (
    <DialogContext.Provider value={{ onOpenChange }}>
      <Modal
        visible={!!open}
        transparent
        animationType="fade"
        onRequestClose={() => onOpenChange?.(false)}>
        {children}
      </Modal>
    </DialogContext.Provider>
  );
}

export function DialogTrigger({ children }: { children?: React.ReactNode }) {
  return <>{children}</>;
}

export function DialogClose({ onPress, children }: { onPress?: () => void; children?: React.ReactNode }) {
  return <Pressable onPress={onPress}>{children}</Pressable>;
}

export function DialogOverlay({ children }: { children?: React.ReactNode }) {
  const { onOpenChange } = React.useContext(DialogContext);
  return (
    <Pressable
      onPress={() => onOpenChange?.(false)}
      style={[
        StyleSheet.absoluteFill,
        {
          backgroundColor: 'rgba(0,0,0,0.6)',
          justifyContent: 'center',
          padding: Spacing.four,
        },
      ]}>
      {children}
    </Pressable>
  );
}

export function DialogContent({ children }: { children?: React.ReactNode }) {
  const theme = useTheme();
  return (
    <DialogOverlay>
      <Pressable
        style={[
          styles.content,
          { backgroundColor: theme.background, borderColor: theme.border },
        ]}>
        {children}
      </Pressable>
    </DialogOverlay>
  );
}

export function DialogHeader({ children }: { children?: React.ReactNode }) {
  return <View style={styles.header}>{children}</View>;
}

export function DialogFooter({ children }: { children?: React.ReactNode }) {
  return <View style={styles.footer}>{children}</View>;
}

export function DialogTitle({ children }: { children?: React.ReactNode }) {
  return <ThemedText style={styles.title}>{children}</ThemedText>;
}

export function DialogDescription({ children }: { children?: React.ReactNode }) {
  return <ThemedText style={styles.description}>{children}</ThemedText>;
}

const styles = StyleSheet.create({
  content: {
    borderRadius: Spacing.two,
    borderWidth: 1,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  header: {
    gap: Spacing.one,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Spacing.two,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
  },
});