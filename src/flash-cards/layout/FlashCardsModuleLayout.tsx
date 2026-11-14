import { ScrollView, StyleSheet } from 'react-native';
import { Spacing } from '@/constants/theme';

export default function FlashCardsModuleLayout({ children }: { children?: React.ReactNode }) {
  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: Spacing.four,
    gap: Spacing.three,
    alignItems: 'center',
    paddingBottom: Spacing.six,
  },
});