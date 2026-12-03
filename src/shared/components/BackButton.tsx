import { Button, Text } from '@expo/ui';
import ThemedHost from './ThemedHost';

import { useTheme } from '@/theme';
import accessibleLabel from './accessibleLabel';

interface BackButtonProps {
  onPress: () => void;
}

/** Bouton retour de l'en-tête (fiche produit, y compris pendant son chargement). */
export default function BackButton(props: BackButtonProps) {
  const { onPress } = props;
  const { colors } = useTheme();

  return (
    <ThemedHost matchContents>
      <Button variant="text" onPress={onPress} modifiers={accessibleLabel('Retour au catalogue')}>
        <Text textStyle={{ fontSize: 36, lineHeight: 36, color: colors.onHeader }}>‹</Text>
      </Button>
    </ThemedHost>
  );
}
