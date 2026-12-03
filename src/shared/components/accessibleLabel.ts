import type { ButtonProps } from '@expo/ui';

/** Web : les composants universels n'ont pas de modificateurs natifs. */
export default function accessibleLabel(_label: string): NonNullable<ButtonProps['modifiers']> {
  return [];
}
