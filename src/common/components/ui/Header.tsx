import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '@/auth/hooks/useAuth';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const NAV_ITEMS = [
  { label: 'Decks', path: '/decks' },
  { label: 'Dictionary', path: '/' },
  { label: 'Compare', path: '/dictionary/compare' },
  { label: 'Meaning', path: '/dictionary/meaning' },
] as const;

export default function Header() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();
  const { isUserLogged, signOutUser } = useAuth();

  const isActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`);

  return (
    <View
      style={[
        styles.header,
        {
          backgroundColor: theme.backgroundTertiary,
          paddingTop: insets.top + Spacing.two,
        },
      ]}>
      <View style={styles.nav}>
        {NAV_ITEMS.map(({ label, path }) => (
          <Pressable
            key={label}
            onPress={() => router.push(path)}
            style={[
              styles.navItem,
              {
                backgroundColor: isActive(path) ? theme.backgroundElement : 'transparent',
              },
            ]}>
            <Text style={[styles.navText, { color: theme.text, opacity: isActive(path) ? 1 : 0.7 }]}>
              {label}
            </Text>
          </Pressable>
        ))}
      </View>
      {isUserLogged ? (
        <Pressable onPress={() => signOutUser()} style={styles.logout}>
          <Text style={[styles.navText, { color: theme.text, opacity: 0.7 }]}>Log out</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 56,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    flexShrink: 1,
  },
  navItem: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: Spacing.one,
  },
  navText: {
    fontSize: 14,
  },
  logout: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
  },
});