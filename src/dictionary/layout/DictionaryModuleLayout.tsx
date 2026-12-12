import { ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MobileBreakpoint, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type DictionaryModuleLayoutProps = {
  children?: ReactNode;
  searchBar?: ReactNode;
};

export default function DictionaryModuleLayout({
  children,
  searchBar,
}: DictionaryModuleLayoutProps) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const isMobile = width < MobileBreakpoint;

  if (!searchBar || !isMobile) {
    return (
      <View style={styles.container}>
        {searchBar}
        {children}
      </View>
    );
  }

  return (
    <View style={styles.mobileContainer}>
      <View style={styles.mobileContent}>{children}</View>
      <View
        style={[
          styles.footer,
          {
            backgroundColor: theme.background,
            borderTopColor: theme.border,
            paddingBottom: Math.max(insets.bottom, Spacing.two),
          },
        ]}>
        {searchBar}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.four,
    gap: Spacing.three,
    alignItems: 'center',
  },
  mobileContainer: {
    flex: 1,
    alignItems: 'center',
  },
  mobileContent: {
    flex: 1,
    width: '100%',
    padding: Spacing.four,
    paddingBottom: Spacing.three,
    gap: Spacing.three,
    alignItems: 'center',
  },
  footer: {
    width: '100%',
    paddingTop: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
