import { Column, Text } from '@expo/ui';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ThemedHost from './ThemedHost';

import { useThemedStyles, type Theme } from '@/theme';

/** Props typées : `subtitle` est optionnel grâce au `?`. */
interface HeaderProps {
  title: string;
  subtitle?: string;
  /** Élément optionnel affiché à gauche du titre (ex. bouton retour de la fiche). */
  left?: ReactNode;
  /** Élément optionnel affiché à droite du titre (ex. bouton « Modifier » de la fiche). */
  right?: ReactNode;
}

/**
 * En-tête de l'application.
 * Composant de présentation : il ne gère aucun état, il affiche ses props.
 * Ses couleurs viennent du thème (`header`, `onHeader`) : il reste sombre dans les deux modes.
 * Il respecte l'encoche, la Dynamic Island et la barre d'état de chaque appareil.
 */
export default function Header(props: HeaderProps) {
  const { title, subtitle, left, right } = props;
  const { theme, styles } = useThemedStyles(createStyles);
  // Hauteur de l'encoche / Dynamic Island / barre d'état, propre à chaque appareil.
  const insets = useSafeAreaInsets();
  // En paysage, l'encoche passe sur un côté : on écarte aussi le texte à gauche et à droite.
  const safePadding = {
    paddingTop: insets.top + theme.spacing.md,
    paddingLeft: insets.left + theme.spacing.lg,
    paddingRight: insets.right + theme.spacing.lg,
  };

  return (
    <View style={[styles.container, safePadding]}>
      <View style={styles.row}>
        {left}
        <ThemedHost matchContents={{ vertical: true }} style={styles.texts}>
          <Column spacing={theme.spacing.xs}>
            {/* numberOfLines : un nom de produit trop long est tronqué au lieu de pousser l'en-tête */}
            <Text numberOfLines={1} textStyle={{ ...theme.typography.title, color: theme.colors.onHeader }}>
              {title}
            </Text>
            {/* Rendu conditionnel : rien n'est affiché si subtitle est absent */}
            {subtitle ? (
              <Text textStyle={{ ...theme.typography.caption, color: theme.colors.onHeaderMuted }}>{subtitle}</Text>
            ) : null}
          </Column>
        </ThemedHost>
        {right}
      </View>
    </View>
  );
}

// Fonction définie hors du composant : sa référence est stable, les styles
// ne sont recréés que lorsque le thème change.
const createStyles = ({ colors, spacing }: Theme) =>
  StyleSheet.create({
    container: {
      paddingBottom: spacing.lg,
      backgroundColor: colors.header,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    texts: {
      flex: 1, // le titre prend la place laissée par l'élément de gauche
    },
  });
