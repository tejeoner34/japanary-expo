import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Input, Button } from '@/common/components/ui';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type MultiWordFormProps = {
  values?: string[];
  onSubmit: (words: string[]) => void;
};

export default function MultiWordForm({ values = [], onSubmit }: MultiWordFormProps) {
  const theme = useTheme();
  const [words, setWords] = useState<string[]>(values);
  const [inputValue, setInputValue] = useState('');
  const maxWords = 10;

  const handleAdd = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    if (words.length >= maxWords) return;
    setWords((prev) => [...prev, trimmed]);
    setInputValue('');
  };

  const handleRemove = (index: number) => {
    setWords((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCompare = () => {
    if (words.length === 0) return;
    onSubmit(words);
  };

  return (
    <View style={styles.wrapper}>
      {words.length > 0 ? (
        <View style={styles.wordsList}>
          {words.map((word, idx) => (
            <View
              key={idx}
              style={[
                styles.wordItem,
                { backgroundColor: theme.backgroundSecondary, borderRadius: Spacing.one },
              ]}>
              <Text style={{ color: theme.text }}>{word}</Text>
              <Pressable onPress={() => handleRemove(idx)} hitSlop={8} accessibilityLabel={`remove ${word}`}>
                <Text style={{ color: theme.textSecondary }}>✕</Text>
              </Pressable>
            </View>
          ))}
        </View>
      ) : null}

      <View style={styles.form}>
        <View style={styles.inputWrapper}>
          <Input
            placeholder="入力..."
            value={inputValue}
            onChangeText={setInputValue}
            disabled={words.length >= maxWords}
            onSubmitEditing={handleAdd}
            returnKeyType="done"
          />
        </View>
        <Button variant="primary" onPress={handleAdd} disabled={words.length >= maxWords}>
          Add
        </Button>
      </View>

      <Button variant="secondary" onPress={handleCompare} disabled={words.length === 0}>
        Compare
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    gap: Spacing.two,
  },
  wordsList: {
    gap: Spacing.one,
  },
  wordItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.two,
  },
  form: {
    flexDirection: 'row',
    gap: Spacing.two,
    alignItems: 'center',
  },
  inputWrapper: {
    flex: 1,
  },
});