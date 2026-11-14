import * as React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/common/components/ui/DropdownMenu';
import { useTheme } from '@/hooks/use-theme';

interface Item {
  name: string;
  icon?: React.ReactNode;
  action: () => void;
}

interface CustomDropdownMenuProps {
  items: Item[];
  children: React.ReactNode;
}

export default function CustomDropdownMenu({ items, children }: CustomDropdownMenuProps) {
  const theme = useTheme();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>{children}</DropdownMenuTrigger>
      <DropdownMenuContent>
        {items.map(({ name, icon, action }, index) => (
          <View key={index}>
            <DropdownMenuItem onSelect={action}>
              {icon}
              <Text style={[styles.itemText, { color: theme.popoverForeground }]}>{name}</Text>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </View>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const styles = StyleSheet.create({
  itemText: {
    fontSize: 14,
    marginLeft: 6,
  },
});