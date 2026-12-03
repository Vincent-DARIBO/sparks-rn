import { CircularProgressIndicator } from '@expo/ui/jetpack-compose';
import { size as sizeModifier } from '@expo/ui/jetpack-compose/modifiers';
import ThemedHost from './ThemedHost';

import accessibleLabel from './accessibleLabel';

interface SpinnerProps {
  size?: 'small' | 'large';
  color: string;
  accessibilityLabel?: string;
}

/** Indicateur d'activité Jetpack Compose (Android). Même API que Spinner.ios.tsx et Spinner.tsx. */
export default function Spinner(props: SpinnerProps) {
  const { size = 'small', color, accessibilityLabel } = props;
  const dimension = size === 'large' ? 36 : 20;

  return (
    <ThemedHost matchContents>
      <CircularProgressIndicator
        color={color}
        modifiers={[
          sizeModifier(dimension, dimension),
          ...(accessibilityLabel ? accessibleLabel(accessibilityLabel) : []),
        ]}
      />
    </ThemedHost>
  );
}
