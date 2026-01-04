/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    lighterBackground: '#9BA1A6',
    tabIconSelected: tintColorDark,
    lightBackground: "#353636",
    success: "#8bff74ff",
    warning: "#fcff48ff",
    error: "#ee7716ff",
    critical: "#ff0000ff",
    button: {
      default: "#ECEDEE",
      pressed: "#a0a0a0ff",
      disabled: "#9e9e9eff"
    }
  },
};
