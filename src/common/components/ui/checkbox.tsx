import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type CheckboxProps = {
  checked: boolean;
  onValueChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  style?: ViewStyle;
};

export function Checkbox({ checked, onValueChange, label, disabled, style }: CheckboxProps) {
  const theme = useTheme();
  return (
    <View style={[styles.row, style]}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked, disabled }}
        disabled={disabled}
        onPress={() => onValueChange(!checked)}
        style={[
          styles.box,
          {
            borderColor: theme.border,
            backgroundColor: checked ? theme.primary : theme.background,
          },
        ]}>
        {checked ? <Text style={styles.check}>✓</Text> : null}
      </Pressable>
      {label ? <Text style={[styles.label, { color: theme.text }]}>{label}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  box: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  label: {
    fontSize: 14,
  },
});