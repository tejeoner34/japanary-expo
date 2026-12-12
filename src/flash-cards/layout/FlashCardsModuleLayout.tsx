import { ScrollView, StyleSheet } from 'react-native';
import { RefreshableScrollView } from '@/common/components/ui';
import { Spacing } from '@/constants/theme';

type FlashCardsModuleLayoutProps = {
  children?: React.ReactNode;
  onRefresh?: () => void;
  refreshing?: boolean;
};

export default function FlashCardsModuleLayout({
  children,
  onRefresh,
  refreshing,
}: FlashCardsModuleLayoutProps) {
  if (onRefresh) {
    return (
      <RefreshableScrollView
        onRefresh={onRefresh}
        refreshing={refreshing}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled">
        {children}
      </RefreshableScrollView>
    );
  }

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
