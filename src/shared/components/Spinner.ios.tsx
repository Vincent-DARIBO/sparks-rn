import { ProgressView } from '@expo/ui/swift-ui';
import { controlSize, tint } from '@expo/ui/swift-ui/modifiers';
import ThemedHost from './ThemedHost';

import accessibleLabel from './accessibleLabel';

interface SpinnerProps {
  size?: 'small' | 'large';
  color: string;
  accessibilityLabel?: string;
}

/** Indicateur d'activité SwiftUI (iOS). Même API que Spinner.android.tsx et Spinner.tsx. */
export default function Spinner(props: SpinnerProps) {
  const { size = 'small', color, accessibilityLabel } = props;

  return (
    <ThemedHost matchContents>
      <ProgressView
        modifiers={[
          tint(color),
          controlSize(size === 'large' ? 'large' : 'small'),
          ...(accessibilityLabel ? accessibleLabel(accessibilityLabel) : []),
        ]}
      />
    </ThemedHost>
  );
}
