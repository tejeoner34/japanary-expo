import { StyleSheet, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type TextareaProps = TextInputProps & {
  wrapperStyle?: ViewStyle;
};

export function Textarea({ wrapperStyle, style, ...props }: TextareaProps) {
  const theme = useTheme();
  return (
    <View style={[styles.wrapper, wrapperStyle]}>
      <TextInput
        multiline
        placeholderTextColor={theme.muted}
        style={[
          styles.input,
          {
            color: theme.text,
            backgroundColor: theme.background,
            borderColor: theme.border,
            textAlignVertical: 'top',
          },
          style,
        ]}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: Spacing.one,
  },
  input: {
    minHeight: 96,
    borderWidth: 1,
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    fontSize: 16,
  },
});