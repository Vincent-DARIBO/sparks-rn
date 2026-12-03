import { Column, Text } from '@expo/ui';
import { StyleSheet, View } from 'react-native';
import ThemedHost from './ThemedHost';

import { useThemedStyles, type ColorTokens, type Theme } from '@/theme';

interface StatTileProps {
  label: string;
  value: number;
  /** Couleur sémantique de la valeur (par défaut : texte principal). */
  tone?: keyof ColorTokens;
}

/** Tuile de chiffre clé affichée sur l'écran d'accueil. */
export default function StatTile(props: StatTileProps) {
  const { label, value, tone = 'text' } = props;
  const { theme, styles } = useThemedStyles(createStyles);

  return (
    <View style={styles.tile}>
      <ThemedHost matchContents={{ vertical: true }} style={styles.content}>
        <Column alignment="center" spacing={theme.spacing.xs}>
          <Text textStyle={{ fontSize: 24, fontWeight: '700', color: theme.colors[tone], textAlign: 'center' }}>
            {String(value)}
          </Text>
          <Text textStyle={{ ...theme.typography.caption, color: theme.colors.textMuted, textAlign: 'center' }}>
            {label}
          </Text>
        </Column>
      </ThemedHost>
    </View>
  );
}

const createStyles = ({ colors, spacing, radius }: Theme) =>
  StyleSheet.create({
    tile: {
      flex: 1, // les tuiles d'une même ligne se partagent la largeur à parts égales
      backgroundColor: colors.surface,
      borderRadius: radius.md,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
      padding: spacing.md,
    },
    content: { alignSelf: 'stretch' },
  });
