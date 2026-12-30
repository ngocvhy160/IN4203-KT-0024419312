import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import HomestayCard from '../components/HomestayCard';
import { HOMESTAYS } from '../data/homestays';
import { fetchHomestays } from '../services/api';
import { colors, radius, space } from '../theme';
import type { Homestay } from '../types';

export default function HomeScreen({ navigation }: any) {
  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState<string>('Tất cả');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await fetchHomestays();
        if (active && Array.isArray(data) && data.length > 0) {
          setHomestays(data);
        } else if (active) {
          setHomestays(HOMESTAYS);
        }
      } catch {
        if (active) setHomestays(HOMESTAYS);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const areas = useMemo(() => {
    const list = Array.from(
      new Set(homestays.map((h) => String(h.area ?? '').trim()).filter(Boolean))
    );
    return ['Tất cả', ...list];
  }, [homestays]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return homestays.filter((h) => {
      const id = String(h.id);
      const matchQuery = !q || h.name.toLowerCase().includes(q);
      const matchArea = selectedArea === 'Tất cả' || h.area === selectedArea;
      const matchFav = !onlyFavorites || favorites.includes(id);
      return matchQuery && matchArea && matchFav;
    });
  }, [homestays, query, selectedArea, onlyFavorites, favorites]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0f766e" />
        <Text style={styles.loadingText}>Đang tải homestay...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.heroCard}>
        <View>
          <Text style={styles.heroTitle}>Homestay quanh Trường</Text>
          <Text style={styles.heroSub}>
            {filtered.length}/{homestays.length} chỗ ở · Đã thích {favorites.length}
          </Text>
        </View>
        <Pressable
          onPress={() => setOnlyFavorites((v) => !v)}
          style={[styles.favPill, onlyFavorites && styles.favPillActive]}
        >
          <Text style={[styles.favPillText, onlyFavorites && styles.favPillTextActive]}>
            {onlyFavorites ? '♥ Đã thích' : '♡ Yêu thích'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Tìm theo tên homestay..."
          placeholderTextColor="#64748b"
          style={styles.searchInput}
        />
        {query ? (
          <Pressable onPress={() => setQuery('')} hitSlop={8}>
            <Text style={styles.clearText}>Xoá</Text>
          </Pressable>
        ) : null}
      </View>

      <View style={styles.chipsWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContent}
        >
          {areas.map((area) => {
            const active = selectedArea === area;
            return (
              <Pressable
                key={area}
                onPress={() => setSelectedArea(area)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {area}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Không tìm thấy</Text>}
        renderItem={({ item }) => {
          const id = String(item.id);
          return (
            <HomestayCard
              homestay={item}
              isFavorite={favorites.includes(id)}
              onPress={() => navigation.navigate('Detail', { homestay: item })}
              onLongPress={() => toggleFavorite(id)}
            />
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7f6',
    paddingHorizontal: space.md,
    paddingTop: space.sm,
    gap: 10,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f4f7f6',
    gap: 8,
  },
  loadingText: {
    color: '#475569',
    fontSize: 13,
  },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0f766e',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  heroSub: {
    color: '#ccfbf1',
    fontSize: 12,
    marginTop: 2,
  },
  favPill: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  favPillActive: {
    backgroundColor: '#ffffff',
    borderColor: '#ffffff',
  },
  favPillText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  favPillTextActive: {
    color: '#e11d48',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  searchIcon: {
    fontSize: 16,
    color: '#64748b',
  },
  searchInput: {
    flex: 1,
    color: '#0f172a',
    fontSize: 14,
    paddingVertical: 0,
  },
  clearText: {
    color: '#0f766e',
    fontSize: 12,
    fontWeight: '700',
  },
  chipsWrap: {
    height: 36,
    justifyContent: 'center',
  },
  chipsContent: {
    alignItems: 'center',
    gap: 8,
    paddingRight: 4,
  },
  chip: {
    height: 32,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: '#0f766e',
    borderColor: '#0f766e',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  chipTextActive: {
    color: '#ffffff',
  },
  list: {
    gap: 10,
    paddingBottom: space.md,
  },
  empty: {
    textAlign: 'center',
    color: '#64748b',
    marginTop: 28,
    fontSize: 14,
  },
});