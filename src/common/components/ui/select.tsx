import { createContext, useCallback, useContext, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type SelectContextValue = {
  open: boolean;
  value?: string;
  label?: string;
  setOpen: (open: boolean) => void;
  onValueChange?: (value: string, label?: string) => void;
};

const SelectContext = createContext<SelectContextValue>({
  open: false,
  setOpen: () => {},
});

export type SelectProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
};

export function Select({ value, defaultValue, onValueChange, children }: SelectProps) {
  const [open, setOpenState] = useState(false);
  const [selection, setSelection] = useState<{ value?: string; label?: string }>({
    value: defaultValue,
  });

  const setOpen = useCallback((next: boolean) => setOpenState(next), []);

  const handleValueChange = useCallback(
    (next: string, label?: string) => {
      setSelection({ value: next, label });
      onValueChange?.(next);
    },
    [onValueChange]
  );

  return (
    <SelectContext.Provider
      value={{ open, value: value ?? selection.value, label: selection.label, setOpen, onValueChange: handleValueChange }}>
      {children}
    </SelectContext.Provider>
  );
}

export function SelectTrigger({
  children,
  disabled,
  style,
}: {
  children?: React.ReactNode;
  disabled?: boolean;
  style?: ViewStyle;
}) {
  const theme = useTheme();
  const { setOpen } = useContext(SelectContext);
  return (
    <Pressable
      disabled={disabled}
      onPress={() => setOpen(true)}
      style={[styles.trigger, { backgroundColor: theme.background, borderColor: theme.border }, style]}>
      {children}
    </Pressable>
  );
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
  const theme = useTheme();
  const { value, label } = useContext(SelectContext);
  const text = label ?? (value ? String(value) : '');
  return <Text style={{ color: text ? theme.text : theme.muted }}>{text || placeholder || 'Select...'}</Text>;
}

export function SelectContent({
  children,
  onClose,
}: {
  children?: React.ReactNode;
  onClose?: () => void;
}) {
  const theme = useTheme();
  const { open, setOpen } = useContext(SelectContext);

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      setOpen(false);
    }
  };

  return (
    <Modal transparent animationType="fade" visible={open} onRequestClose={handleClose}>
      <Pressable style={styles.backdrop} onPress={handleClose}>
        <View style={[styles.content, { backgroundColor: theme.popover, borderColor: theme.border }]}>
          {children}
        </View>
      </Pressable>
    </Modal>
  );
}

export function SelectGroup({ children }: { children?: React.ReactNode }) {
  return <View>{children}</View>;
}

export function SelectItem({
  value,
  children,
  style,
}: {
  value: string;
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  const theme = useTheme();
  const { setOpen, onValueChange, value: selectedValue } = useContext(SelectContext);

  const label = typeof children === 'string' ? children : '';

  const handlePress = () => {
    onValueChange?.(value, label);
    setOpen(false);
  };

  const isSelected = selectedValue === value;

  return (
    <Pressable onPress={handlePress} style={[styles.item, isSelected && { backgroundColor: theme.accent }, style]}>
      <Text style={{ color: theme.text, fontSize: 14 }}>
        {children}
        {isSelected ? ' ✓' : ''}
      </Text>
    </Pressable>
  );
}

export function SelectLabel({ children }: { children?: React.ReactNode }) {
  const theme = useTheme();
  return <Text style={[styles.label, { color: theme.muted }]}>{children}</Text>;
}

export function SelectSeparator() {
  const theme = useTheme();
  return <View style={[styles.separator, { backgroundColor: theme.border }]} />;
}

export function SelectScrollUpButton() {
  return null;
}

export function SelectScrollDownButton() {
  return null;
}

const styles = StyleSheet.create({
  trigger: {
    borderWidth: 1,
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  content: {
    width: '80%',
    borderRadius: Spacing.three,
    paddingVertical: Spacing.two,
    borderWidth: 1,
  },
  item: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
  },
  separator: {
    height: 1,
    marginVertical: Spacing.two,
  },
});