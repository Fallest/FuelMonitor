import { Text, type TextProps, StyleSheet } from 'react-native';

import { useThemeColor } from '@hooks/useThemeColor';
import { Colors } from '@customTypes/Colors';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <Text
      style={[
        { color },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'link' ? styles.link : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const sizing = 0.7;

const styles = StyleSheet.create({
  default: {
    fontSize: 16 * sizing,
    lineHeight: 24 * sizing,
  },
  defaultSemiBold: {
    fontSize: 16 * sizing,
    lineHeight: 24 * sizing,
    fontWeight: '600',
  },
  title: {
    fontSize: 32 * sizing,
    fontWeight: 'bold',
    lineHeight: 32 * sizing,
  },
  subtitle: {
    fontSize: 20 * sizing,
    fontWeight: 'bold',
    color: Colors.dark.tabIconDefault
  },
  link: {
    lineHeight: 30 * sizing,
    fontSize: 16 * sizing,
    color: '#0a7ea4',
  },
});
