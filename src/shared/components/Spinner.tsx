import { ActivityIndicator } from 'react-native';

interface SpinnerProps {
  size?: 'small' | 'large';
  color: string;
  accessibilityLabel?: string;
}

/** Version web : @expo/ui n'a pas d'indicateur d'activité universel, on garde celui de React Native. */
export default function Spinner(props: SpinnerProps) {
  const { size = 'small', color, accessibilityLabel } = props;

  return <ActivityIndicator size={size} color={color} accessibilityLabel={accessibilityLabel} />;
}
