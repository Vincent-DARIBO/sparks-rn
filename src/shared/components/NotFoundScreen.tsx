import { Button, Column, Text } from '@expo/ui';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import ThemedHost from './ThemedHost';

import { useThemedStyles, type Theme } from '@/theme';
import Header from './Header';

interface NotFoundScreenProps {
  /** Titre de l'en-tête : « Introuvable » par défaut. */
  title?: string;
  message: string;
}

/** Écran affiché pour une adresse sans route ou un produit introuvable. */
export default function NotFoundScreen(props: NotFoundScreenProps) {
  const { title = 'Introuvable', message } = props;
  const { theme, styles } = useThemedStyles(createStyles);
  const router = useRouter();

  return (
    <View style={styles.screen}>
      <Header title={title} />
      <View style={styles.body}>
        <ThemedHost matchContents={{ vertical: true }} style={styles.content} seedColor={theme.colors.primary}>
          <Column alignment="center" spacing={theme.spacing.lg}>
            <Text textStyle={{ ...theme.typography.body, color: theme.colors.text, textAlign: 'center' }}>
              {message}
            </Text>
            {/*
              dismissTo : ferme les écrans jusqu'au catalogue s'il est déjà dans la pile (recherche et
              filtre conservés) ; sinon (pile vide après un lien profond), le catalogue remplace cet écran.
            */}
            <Button variant="text" label="Retour au catalogue" onPress={() => router.dismissTo('/')} />
          </Column>
        </ThemedHost>
      </View>
    </View>
  );
}

const createStyles = ({ colors, spacing }: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    body: { flex: 1, justifyContent: 'center', padding: spacing.xl },
    content: { alignSelf: 'stretch' },
  });
