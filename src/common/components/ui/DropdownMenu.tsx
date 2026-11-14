import * as React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type DropdownContextValue = {
  setOpen: (open: boolean) => void;
};

const DropdownContext = React.createContext<DropdownContextValue | null>(null);

function useDropdownContext() {
  const ctx = React.useContext(DropdownContext);
  if (!ctx) {
    throw new Error('DropdownMenu components must be used inside <DropdownMenu>');
  }
  return ctx;
}

export function DropdownMenu({ children }: { children?: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <DropdownContext.Provider value={{ setOpen }}>
      <OpenProvider open={open} setOpen={setOpen}>
        {children}
      </OpenProvider>
    </DropdownContext.Provider>
  );
}

const OpenContext = React.createContext<{ open: boolean }>({ open: false });

function OpenProvider({
  open,
  setOpen,
  children,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  children?: React.ReactNode;
}) {
  return (
    <DropdownContext.Provider value={{ setOpen }}>
      <OpenContext.Provider value={{ open }}>{children}</OpenContext.Provider>
    </DropdownContext.Provider>
  );
}

export function DropdownMenuTrigger({ children }: { children?: React.ReactNode }) {
  const { setOpen } = useDropdownContext();
  return <Pressable onPress={() => setOpen(true)}>{children}</Pressable>;
}

export function DropdownMenuContent({ children }: { children?: React.ReactNode }) {
  const theme = useTheme();
  const { setOpen } = useDropdownContext();
  const { open } = React.useContext(OpenContext);

  return (
    <Modal transparent animationType="fade" visible={open} onRequestClose={() => setOpen(false)}>
      <Pressable
        style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: Spacing.three }]}
        onPress={() => setOpen(false)}>
        <View style={[styles.content, { backgroundColor: theme.popover }]}>{children}</View>
      </Pressable>
    </Modal>
  );
}

export type DropdownMenuItemProps = {
  onSelect?: () => void;
  children?: React.ReactNode;
};

export function DropdownMenuItem({ onSelect, children }: DropdownMenuItemProps) {
  const theme = useTheme();
  const { setOpen } = useDropdownContext();
  return (
    <Pressable
      onPress={() => {
        onSelect?.();
        setOpen(false);
      }}
      style={[styles.item, { backgroundColor: theme.popover }]}>
      {children}
    </Pressable>
  );
}

export function DropdownMenuSeparator() {
  const theme = useTheme();
  return <View style={[styles.separator, { backgroundColor: theme.border }]} />;
}

const styles = StyleSheet.create({
  content: {
    borderRadius: Spacing.two,
    paddingVertical: Spacing.one,
    overflow: 'hidden',
    alignSelf: 'center',
    minWidth: 240,
  },
  item: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginVertical: Spacing.one,
  },
});