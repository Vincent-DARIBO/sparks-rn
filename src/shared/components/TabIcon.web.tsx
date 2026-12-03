import Ionicons from '@expo/vector-icons/Ionicons';

import { useTheme } from '@/theme';
import type { TabIconName } from './TabIcon';

const IONICONS = {
  catalog: 'list',
  scanner: 'barcode-outline',
  settings: 'settings-outline',
} as const satisfies Record<TabIconName, string>;

interface TabIconProps {
  name: TabIconName;
  size: number;
  focused: boolean;
}

/** Version web de TabIcon : `Icon` de @expo/ui ne s'y affiche pas, on garde Ionicons. */
export default function TabIcon(props: TabIconProps) {
  const { name, size, focused } = props;
  const { colors } = useTheme();

  return <Ionicons name={IONICONS[name]} size={size} color={focused ? colors.primary : colors.textMuted} />;
}
