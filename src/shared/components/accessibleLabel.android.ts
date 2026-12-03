import { semantics } from '@expo/ui/jetpack-compose/modifiers';

/** Libellé lu par TalkBack sur un composant @expo/ui. */
export default function accessibleLabel(label: string) {
  return [semantics({ contentDescription: label })];
}
