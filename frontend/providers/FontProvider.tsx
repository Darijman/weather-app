import React, { ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { Provider as PaperProvider, MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { useFonts, Nunito_400Regular, Nunito_700Bold } from '@expo-google-fonts/nunito';

type Props = {
  children: ReactNode;
};

export function FontProvider({ children }: Props) {
  const colorScheme = useColorScheme();

  const [fontsLoaded] = useFonts({
    Nunito: Nunito_400Regular,
    NunitoBold: Nunito_700Bold,
  });

  if (!fontsLoaded) return null;

  const baseTheme = colorScheme === 'dark' ? MD3DarkTheme : MD3LightTheme;

  const theme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      onSurface: colorScheme === 'dark' ? '#fff' : '#000',
    },
    fonts: Object.fromEntries(
      Object.entries(baseTheme.fonts).map(([key, value]) => [key, { ...value, fontFamily: key.includes('body') ? 'Nunito' : 'NunitoBold' }]),
    ),
  };

  return <PaperProvider theme={theme}>{children}</PaperProvider>;
}
