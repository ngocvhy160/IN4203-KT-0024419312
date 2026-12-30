import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { space } from '../theme';
import type { Homestay } from '../types';

type Props = {
  homestay: Homestay;
  isFavorite?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
};

const AREA_COLORS: Record<string, { bg: string; softBg: string; border: string }> = {
  'cao lãnh': { bg: '#0f766e', softBg: '#f0fdfa', border: '#99f6e4' },
  'sa đéc': { bg: '#0369a1', softBg: '#f0f9ff', border: '#bae6fd' },
  'tháp mười': { bg: '#b45309', softBg: '#fffbeb', border: '#fde68a' },
  'lấp vò': { bg: '#4338ca', softBg: '#eef2ff', border: '#c7d2fe' },
};

const FALLBACK_COLORS = [
  { bg: '#047857', softBg: '#ecfdf5', border: '#a7f3d0' },
  { bg: '#0e7490', softBg: '#ecfeff', border: '#a5f3fc' },
  { bg: '#a16207', softBg: '#fefce8', border: '#fef08a' },
];

export default function HomestayCard({
  homestay,
  isFavorite = false,
  onPress,
  onLongPress,
}: Props) {
  const active = Boolean(isFavorite);
  const initial = (homestay.name?.trim()?.[0] ?? '?').toUpperCase();
  const areaKey = String(homestay.area ?? '').trim().toLowerCase();
  const palette =
    AREA_COLORS[areaKey] ??
    FALLBACK_COLORS[Math.abs(initial.charCodeAt(0)) % FALLBACK_COLORS.length];

  const formattedPrice = `${Number(homestay.price).toLocaleString('vi-VN')} đ`;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={250}
      style={({ pressed }) => [
        styles.card,
        active && styles.cardActive,
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.badge, { backgroundColor: palette.bg }]}>
        <Text style={styles.badgeText}>{initial}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {homestay.name}
        </Text>
        <View style={[styles.areaTag, { backgroundColor: palette.softBg, borderColor: palette.border }]}>
          <Text style={[styles.areaText, { color: palette.bg }]} numberOfLines={1}>
            {homestay.area}
          </Text>
        </View>
      </View>

      <View style={styles.right}>
        <View style={styles.priceBox}>
          <Text style={styles.price}>{formattedPrice}</Text>
          <Text style={styles.perNight}>/đêm</Text>
        </View>
        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            onLongPress?.();
          }}
          hitSlop={8}
          style={[styles.heartBtn, active ? styles.heartActive : styles.heartIdle]}
        >
          <Text style={[styles.heartText, active && styles.heartTextActive]}>
            {active ? '♥' : '♡'}
          </Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: space.md,
    gap: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
      },
      android: {
        elevation: 2,
      },
      default: {},
    }),
  },
  cardActive: {
    borderColor: '#fda4af',
  },
  pressed: {
    opacity: 0.94,
    transform: [{ scale: 0.99 }],
  },
  badge: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 18,
  },
  info: {
    flex: 1,
    gap: 5,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  areaTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    borderWidth: 1,
  },
  areaText: {
    fontSize: 11,
    fontWeight: '700',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  priceBox: {
    alignItems: 'flex-end',
    backgroundColor: '#f0fdfa',
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#ccfbf1',
  },
  price: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0f766e',
  },
  perNight: {
    fontSize: 10,
    color: '#0d9488',
    fontWeight: '600',
  },
  heartBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  heartIdle: {
    backgroundColor: '#f8fafc',
    borderColor: '#cbd5e1',
  },
  heartActive: {
    backgroundColor: '#ffe4e6',
    borderColor: '#fb7185',
  },
  heartText: {
    fontSize: 16,
    lineHeight: 18,
    color: '#64748b',
  },
  heartTextActive: {
    color: '#e11d48',
  },
});