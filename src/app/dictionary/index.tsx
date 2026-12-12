import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import DictionaryModuleLayout from '@/dictionary/layout/DictionaryModuleLayout';
import Form from '@/dictionary/components/Form';
import CustomText from '@/common/components/ui/CustomText';
import { Spacing } from '@/constants/theme';

export default function DictionaryScreen() {
  const router = useRouter();

  const handleSearch = (word: string) => {
    router.push(`/dictionary/search/${word}`);
  };

  return (
    <DictionaryModuleLayout searchBar={<Form onSubmit={handleSearch} hasDeleteAction />}>
      <View style={styles.texts}>
        <CustomText tag="h1" text="Japanese Dictionary" />
        <CustomText tag="p" text="Search for a word in Kanji, Hiragana or Katakana. Ex: 辞書" styles={{ textAlign: 'center' }} />
      </View>
    </DictionaryModuleLayout>
  );
}

const styles = StyleSheet.create({
  texts: {
    alignItems: 'center',
    gap: Spacing.three,
  },
});