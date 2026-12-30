import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const CHANNEL_URL = 'https://youtube.com/@santijuegayaprendeoficialyt';
const FEED_URL = 'https://santijuegayaprende.github.io/videos.json';
const REFRESH_MS = 5 * 60 * 1000;

type VideoItem = {
  id: string;
  title: string;
  url?: string;
};

type Feed = {
  updatedAt?: string;
  videos?: VideoItem[];
  shorts?: VideoItem[];
  latestVideo?: VideoItem | null;
  latestShort?: VideoItem | null;
};

function getVideoUrl(item: VideoItem, isShort: boolean) {
  return item.url || (isShort
    ? 'https://youtube.com/shorts/' + item.id
    : 'https://youtube.com/watch?v=' + item.id);
}

function MediaCard({ item, isShort }: { item: VideoItem; isShort: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={(isShort ? 'Short: ' : 'Vídeo: ') + item.title}
      onPress={() => Linking.openURL(getVideoUrl(item, isShort))}
      style={({ focused, pressed }) => [
        styles.mediaCard,
        focused && styles.focused,
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.playMark, isShort && styles.shortMark]}>
        <Text style={styles.playText}>{isShort ? '9:16' : '▶'}</Text>
      </View>
      <View style={styles.mediaCopy}>
        <Text style={styles.mediaType}>{isShort ? 'YOUTUBE SHORT' : 'VÍDEO'}</Text>
        <Text numberOfLines={2} style={styles.mediaTitle}>{item.title}</Text>
      </View>
      <Text style={styles.openMark}>›</Text>
    </Pressable>
  );
}

function MediaSection({
  title,
  items,
  isShort,
  emptyText,
}: {
  title: string;
  items: VideoItem[];
  isShort: boolean;
  emptyText: string;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {items.length ? items.map((item) => (
        <MediaCard key={item.id} item={item} isShort={isShort} />
      )) : <Text style={styles.empty}>{emptyText}</Text>}
    </View>
  );
}

export default function App() {
  const [feed, setFeed] = useState<Feed>({ videos: [], shorts: [] });
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('Conectando con las publicaciones recientes…');

  const refresh = useCallback(async () => {
    try {
      const response = await fetch(FEED_URL + '?t=' + Date.now());
      if (!response.ok) throw new Error('Feed no disponible');
      const data = await response.json() as Feed;
      const videos = Array.isArray(data.videos)
        ? data.videos
        : data.latestVideo ? [data.latestVideo] : [];
      const shorts = Array.isArray(data.shorts)
        ? data.shorts
        : data.latestShort ? [data.latestShort] : [];
      setFeed({ ...data, videos, shorts });
      setStatus('Contenido actualizado automáticamente.');
    } catch {
      setStatus('No se pudo actualizar ahora. Se volverá a intentar automáticamente.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, REFRESH_MS);
    return () => clearInterval(timer);
  }, [refresh]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>CANAL OFICIAL</Text>
          <Text style={styles.heading}>Santi Juega y Aprende</Text>
          <Text style={styles.description}>¡Juega, descubre y aprende conmigo!</Text>
        </View>

        {loading && <ActivityIndicator size="large" color="#7dd3fc" />}
        <MediaSection
          title="Vídeos recientes"
          items={feed.videos || []}
          isShort={false}
          emptyText="Todavía no hay vídeos disponibles."
        />
        <MediaSection
          title="YouTube Shorts recientes"
          items={feed.shorts || []}
          isShort
          emptyText="Todavía no hay Shorts disponibles."
        />

        <View style={styles.statusPanel}>
          <Text style={styles.status}>{status}</Text>
          {feed.updatedAt ? <Text style={styles.updated}>Última actualización: {feed.updatedAt}</Text> : null}
          <Pressable
            accessibilityRole="button"
            onPress={refresh}
            style={({ focused }) => [styles.refreshButton, focused && styles.focused]}
          >
            <Text style={styles.refreshText}>Actualizar ahora</Text>
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => Linking.openURL(CHANNEL_URL)}
          style={({ focused }) => [styles.channelButton, focused && styles.focused]}
        >
          <Text style={styles.channelText}>Abrir canal de YouTube</Text>
        </Pressable>
        <Text style={styles.footer}>Gracias por acompañarme. ¡Suscríbete!</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#10152b' },
  container: { flexGrow: 1, paddingHorizontal: 44, paddingVertical: 30 },
  header: { marginBottom: 18 },
  eyebrow: { color: '#7dd3fc', fontSize: 15, fontWeight: '800', letterSpacing: 3 },
  heading: { color: '#fff', fontSize: 36, fontWeight: '800', marginTop: 7 },
  description: { color: '#cbd5e1', fontSize: 19, marginTop: 6 },
  section: { marginTop: 22 },
  sectionTitle: { color: '#fff', fontSize: 25, fontWeight: '800', marginBottom: 10 },
  mediaCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#202b4a',
    borderColor: '#3b4b70', borderWidth: 2, borderRadius: 13,
    padding: 13, marginBottom: 9,
  },
  focused: { borderColor: '#7dd3fc', backgroundColor: '#30446d' },
  pressed: { opacity: 0.75 },
  playMark: {
    width: 54, height: 42, borderRadius: 8, backgroundColor: '#b91c1c',
    alignItems: 'center', justifyContent: 'center', marginRight: 14,
  },
  shortMark: { backgroundColor: '#7c3aed' },
  playText: { color: '#fff', fontSize: 16, fontWeight: '900' },
  mediaCopy: { flex: 1 },
  mediaType: { color: '#7dd3fc', fontSize: 11, fontWeight: '900', letterSpacing: 1 },
  mediaTitle: { color: '#fff', fontSize: 17, fontWeight: '700', marginTop: 3 },
  openMark: { color: '#fff', fontSize: 30, paddingHorizontal: 8 },
  empty: { color: '#cbd5e1', fontSize: 16, paddingVertical: 10 },
  statusPanel: { marginTop: 22, padding: 15, borderRadius: 12, backgroundColor: '#17213b' },
  status: { color: '#cbd5e1', fontSize: 14 },
  updated: { color: '#94a3b8', fontSize: 12, marginTop: 5 },
  refreshButton: { alignSelf: 'flex-start', marginTop: 12, padding: 10, borderRadius: 8, backgroundColor: '#33466d' },
  refreshText: { color: '#fff', fontWeight: '700' },
  channelButton: { marginTop: 18, padding: 16, borderRadius: 12, backgroundColor: '#b91c1c', alignItems: 'center' },
  channelText: { color: '#fff', fontSize: 18, fontWeight: '800' },
  footer: { color: '#94a3b8', textAlign: 'center', marginTop: 22, fontSize: 14 },
});
