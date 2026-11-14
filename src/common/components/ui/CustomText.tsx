import { Text, TextProps, TextStyle } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

type CustomTextTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'p';

export type CustomTextProps = Partial<TextProps> & {
  tag?: CustomTextTag;
  text?: string;
  styles?: TextStyle | TextStyle[];
};

const styleByTag: Record<CustomTextTag, TextStyle> = {
  h1: { fontSize: 40, fontWeight: '700', textAlign: 'center' },
  h2: { fontSize: 32, fontWeight: '700', textAlign: 'center' },
  h3: { fontSize: 24, fontWeight: '700', textAlign: 'center' },
  h4: { fontSize: 18, fontWeight: '600' },
  h5: { fontSize: 16, fontWeight: '600' },
  p: { fontSize: 14 },
};

export default function CustomText({ tag = 'p', text = '', styles, ...rest }: CustomTextProps) {
  const theme = useTheme();
  return (
    <Text style={[styleByTag[tag], { color: theme.text }, styles]} {...rest}>
      {text}
    </Text>
  );
}