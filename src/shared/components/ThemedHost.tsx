import { Host } from '@expo/ui';
import type { ComponentProps } from 'react';

import { useTheme } from '@/theme';

/**
 * `Host` natif : les contrôles suivent le thème du système, pas le réglage Clair/Sombre de l'app.
 * On force donc le schéma de l'app ; les props de l'appelant restent prioritaires.
 */
export default function ThemedHost(props: ComponentProps<typeof Host>) {
  const { isDark } = useTheme();

  return <Host colorScheme={isDark ? 'dark' : 'light'} {...props} />;
}
