import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Input, Button } from '@/common/components/ui';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type FormProps = {
  value?: string;
  onSubmit: (value: string) => void;
  hasDeleteAction?: boolean;
};

export default function Form({ value = '', onSubmit, hasDeleteAction = false }: FormProps) {
  const theme = useTheme();
  const [inputValue, setInputValue] = useState(value);
  const [prevValue, setPrevValue] = useState(value);

  if (value !== prevValue) {
    setPrevValue(value);
    setInputValue(value);
  }

  const handleSubmit = () => {
    if (inputValue.length) {
      onSubmit(inputValue.trim());
    }
  };

  return (
    <View style={styles.form}>
      <View style={styles.inputWrapper}>
        <Input
          placeholder="入力..."
          value={inputValue}
          onChangeText={setInputValue}
          onSubmitEditing={handleSubmit}
          returnKeyType="search"
          style={styles.input}
        />
        {hasDeleteAction && inputValue.length > 0 ? (
          <Pressable onPress={() => setInputValue('')} style={styles.clearButton}>
            <Text style={{ color: theme.textSecondary }}>✕</Text>
          </Pressable>
        ) : null}
      </View>
      <Button variant="primary" onPress={handleSubmit}>
        Search
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    flexDirection: 'row',
    gap: Spacing.two,
    alignItems: 'center',
  },
  inputWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  input: {
    paddingRight: Spacing.five,
  },
  clearButton: {
    position: 'absolute',
    right: Spacing.three,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
});