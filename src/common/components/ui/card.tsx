import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export const Card = ({ style, children }: { style?: ViewStyle; children?: React.ReactNode }) => {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.background,
          borderColor: theme.border,
        },
        style,
      ]}>
      {children}
    </View>
  );
};

export const CardHeader = ({ children }: { children?: React.ReactNode }) => (
  <View style={styles.section}>{children}</View>
);

export const CardTitle = ({ children }: { children?: React.ReactNode }) => {
  const theme = useTheme();
  return <Text style={[styles.title, { color: theme.text }]}>{children}</Text>;
};

export const CardContent = ({ children }: { children?: React.ReactNode }) => (
  <View style={styles.section}>{children}</View>
);

export const CardFooter = ({ children }: { children?: React.ReactNode }) => (
  <View style={styles.footer}>{children}</View>
);

const styles = StyleSheet.create({
  card: {
    borderRadius: Spacing.two,
    borderWidth: 1,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  section: {
    gap: Spacing.one,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  footer: {
    marginTop: Spacing.two,
    flexDirection: 'row',
    gap: Spacing.two,
  },
});