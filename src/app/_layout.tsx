import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClientProvider, queryClient } from '@/common/config/react-query';
import { AuthContextProvider } from '@/auth/context/authContext';
import { DictionaryContextProvider } from '@/dictionary/context/dictionaryContext';
import { FlashCardsContextProvider } from '@/flash-cards/context/flashCardsContext';
import Header from '@/common/components/ui/Header';
import { Toaster } from '@/common/components/ui';
import { useTheme } from '@/hooks/use-theme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const theme = useTheme();
  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.root}>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <QueryClientProvider client={queryClient}>
            <AuthContextProvider>
              <DictionaryContextProvider>
                <FlashCardsContextProvider>
                  <View style={[styles.root, { backgroundColor: theme.background }]}>
                    <StatusBar style="auto" />
                    <Header />
                    <Stack screenOptions={{ headerShown: false }} />
                    <Toaster />
                  </View>
                </FlashCardsContextProvider>
              </DictionaryContextProvider>
            </AuthContextProvider>
          </QueryClientProvider>
        </ThemeProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});