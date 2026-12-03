import { accessibilityLabel } from '@expo/ui/swift-ui/modifiers';

/** Libellé lu par VoiceOver (et ciblé par Maestro) sur un composant @expo/ui. */
export default function accessibleLabel(label: string) {
  return [accessibilityLabel(label)];
}
