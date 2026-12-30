import React from 'react';
import {
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const CHANNEL_URL = 'https://youtube.com/@santijuegayaprendeoficialyt';
const MOST_VIEWED_VIDEO = 'https://youtu.be/1kaorzgkY_A';
const MOST_VIEWED_SHORT = 'https://youtube.com/shorts/j5_OG0iJcBA';

function YouTubeButton({
  title,
  subtitle,
  url,
}: {
  title: string;
  subtitle: string;
  url: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={() => Linking.openURL(url)}
      style={({ focused, pressed }) => [
        styles.button,
        focused && styles.focused,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.buttonTitle}>{title}</Text>
      <Text style={styles.buttonSubtitle}>{subtitle}</Text>
    </Pressable>
  );
}

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>CANAL OFICIAL</Text>
          <Text style={styles.heading}>Santi Juega y Aprende</Text>
          <Text style={styles.description}>
            ¡Juega, descubre y aprende conmigo!
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Vídeos</Text>
        <YouTubeButton
          title="Vídeo más visto"
          subtitle="Ver el vídeo más popular del canal"
          url={MOST_VIEWED_VIDEO}
        />

        <Text style={styles.sectionTitle}>Shorts</Text>
        <YouTubeButton
          title="Short más visto"
          subtitle="Ver el Short más popular del canal"
          url={MOST_VIEWED_SHORT}
        />

        <Text style={styles.sectionTitle}>Canal</Text>
        <YouTubeButton
          title="Visitar el canal de YouTube"
          subtitle="@santijuegayaprendeoficialyt"
          url={CHANNEL_URL}
        />

        <Text style={styles.footer}>
          Gracias por acompañarme. ¡Suscríbete!
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#10152b',
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 48,
    paddingVertical: 36,
    justifyContent: 'center',
  },
  header: {
    marginBottom: 30,
  },
  eyebrow: {
    color: '#7dd3fc',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 3,
    marginBottom: 8,
  },
  heading: {
    color: '#ffffff',
    fontSize: 38,
    fontWeight: '800',
    marginBottom: 10,
  },
  description: {
    color: '#cbd5e1',
    fontSize: 20,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 23,
    fontWeight: '700',
    marginTop: 18,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#202b4a',
    borderColor: '#3b4b70',
    borderWidth: 2,
    borderRadius: 14,
    paddingHorizontal: 22,
    paddingVertical: 17,
    marginBottom: 8,
  },
  focused: {
    borderColor: '#7dd3fc',
    backgroundColor: '#30446d',
  },
  pressed: {
    opacity: 0.75,
  },
  buttonTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  buttonSubtitle: {
    color: '#cbd5e1',
    fontSize: 15,
    marginTop: 4,
  },
  footer: {
    color: '#94a3b8',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 28,
  },
});
