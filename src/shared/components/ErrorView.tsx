import { Button } from '@expo/ui';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ThemedHost from './ThemedHost';

import { useThemedStyles, type Theme } from '@/theme';
import Spinner from './Spinner';

interface ErrorViewProps {
  message: string;
  onRetry: () => void;
  /** Vrai pendant le nouvel essai : bouton désactivé et indicateur d'activité. */
  isRetrying?: boolean;
  /** Bandeau au-dessus de données déjà affichées, au lieu d'un écran complet. */
  compact?: boolean;
  /** En-tête affiché au-dessus de l'erreur plein écran (fourni par la route). */
  header?: ReactNode;
}

/** Erreur : message clair et bouton « Réessayer », en plein écran ou en bandeau. */
export default function ErrorView(props: ErrorViewProps) {
  const { message, onRetry, isRetrying = false, compact = false, header } = props;
  const { theme, styles } = useThemedStyles(createStyles);

  const content = (
    <View style={compact ? styles.banner : styles.body}>
      {/*
        role « alert » : le lecteur d'écran présente ce texte comme une alerte.
        accessibilityLiveRegion (Android uniquement) : TalkBack annonce le message quand il change.
        iOS n'a pas d'équivalent sur un Text : VoiceOver le lit quand on le parcourt.
      */}
      <Text
        style={[styles.message, compact && styles.messageCompact]}
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
      >
        {message}
      </Text>
      <View style={styles.action}>
        {isRetrying ? <Spinner color={theme.colors.primary} /> : null}
        <ThemedHost matchContents seedColor={theme.colors.primary}>
          <Button label="Réessayer" onPress={onRetry} disabled={isRetrying} />
        </ThemedHost>
      </View>
    </View>
  );

  if (compact) return content;

  return (
    <View style={styles.screen}>
      {header}
      {content}
    </View>
  );
}

const createStyles = ({ colors, spacing, radius, typography }: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    body: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, gap: spacing.lg },
    banner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.lg,
      backgroundColor: colors.surface,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.danger,
    },
    message: { ...typography.body, color: colors.text, textAlign: 'center' },
    messageCompact: { ...typography.caption, flex: 1, textAlign: 'left' },
    action: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  });
