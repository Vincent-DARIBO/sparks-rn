import { Icon } from '@expo/ui';
import ThemedHost from './ThemedHost';

import { useTheme } from '@/theme';

const ICONS = {
  catalog: Icon.select({ ios: 'list.bullet', android: import('@expo/material-symbols/list.xml') }),
  scanner: Icon.select({ ios: 'barcode.viewfinder', android: import('@expo/material-symbols/barcode_scanner.xml') }),
  settings: Icon.select({ ios: 'gearshape', android: import('@expo/material-symbols/settings.xml') }),
};

export type TabIconName = keyof typeof ICONS;

interface TabIconProps {
  name: TabIconName;
  size: number;
  focused: boolean;
}

/**
 * Icône d'onglet native (SF Symbol sur iOS, Material Symbol sur Android).
 * La couleur dépend de `focused` : la couleur fournie par Tabs est typée ColorValue (peut valoir null).
 * Le web utilise TabIcon.web.tsx : `Icon` ne s'y affiche pas.
 */
export default function TabIcon(props: TabIconProps) {
  const { name, size, focused } = props;
  const { colors } = useTheme();

  return (
    <ThemedHost matchContents>
      <Icon name={ICONS[name]} size={size} color={focused ? colors.primary : colors.textMuted} />
    </ThemedHost>
  );
}
