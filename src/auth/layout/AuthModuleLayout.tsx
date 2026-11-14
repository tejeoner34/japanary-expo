import { StyleSheet, View } from 'react-native';
import { Spacing } from '@/constants/theme';

export default function AuthModuleLayout({ children }: { children?: React.ReactNode }) {
  return <View style={styles.container}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.four,
    gap: Spacing.three,
    justifyContent: 'center',
  },
});