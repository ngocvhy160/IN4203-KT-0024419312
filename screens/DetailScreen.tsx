import { useMemo } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { space } from '../theme';
import type { Homestay } from '../types';
import { distanceKm } from '../utils/distance';

const SCHOOL_COORDS = { lat: 10.4606, lng: 105.6366 };

const DEFAULT_AMENITIES = [
  'Wi-Fi miễn phí',
  'Điều hoà',
  'Chỗ để xe',
  'Nước nóng',
];

export default function DetailScreen({ navigation, route }: any) {
  const homestay: Homestay | undefined = route?.params?.homestay;

  if (!homestay) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Không tìm thấy thông tin homestay.</Text>
      </View>
    );
  }

  const anyHomestay = homestay as any;
  const formattedPrice = `${Number(homestay.price).toLocaleString('vi-VN')} đ`;

  const coords = useMemo(() => {
    const lat = anyHomestay.lat ?? anyHomestay.latitude;
    const lng = anyHomestay.lng ?? anyHomestay.longitude;
    if (
      lat != null &&
      lng != null &&
      Number.isFinite(Number(lat)) &&
      Number.isFinite(Number(lng))
    ) {
      return { lat: Number(lat), lng: Number(lng) };
    }
    return null;
  }, [anyHomestay]);

  const rawDistance = useMemo(() => {
    if (!coords) return undefined;
    try {
      const res = (distanceKm as any)(coords, SCHOOL_COORDS);
      return typeof res === 'number' ? res : undefined;
    } catch {
      return undefined;
    }
  }, [coords]);

  const formattedDistance =
    typeof rawDistance === 'number' && Number.isFinite(rawDistance)
      ? `${rawDistance.toFixed(1)} km`
      : '—';

  const amenities: string[] =
    Array.isArray(anyHomestay.amenities) && anyHomestay.amenities.length > 0
      ? anyHomestay.amenities
      : DEFAULT_AMENITIES;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <Text style={styles.areaPill}>{homestay.area}</Text>
          <Text style={styles.title}>{homestay.name}</Text>
        </View>

        <View style={styles.metricsRow}>
          <View style={styles.metricBlock}>
            <Text style={styles.metricCaption}>Giá / đêm</Text>
            <Text style={styles.metricPrice}>{formattedPrice}</Text>
            <Text style={styles.metricNote}>Đã gồm phòng cơ bản</Text>
          </View>

          <View style={styles.metricBlock}>
            <Text style={styles.metricCaption}>Khoảng cách</Text>
            <Text style={styles.metricDistance}>{formattedDistance}</Text>
            <Text style={styles.metricNote}>Tính từ Trường</Text>
          </View>
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>Mô tả</Text>
          <Text style={styles.description}>
            {anyHomestay.description ||
              'Chỗ nghỉ gọn gàng, yên tĩnh, thuận tiện di chuyển quanh Trường và khu ăn uống.'}
          </Text>
          {anyHomestay.address ? (
            <Text style={styles.address}>Địa chỉ: {anyHomestay.address}</Text>
          ) : null}
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>Tiện ích</Text>
          <View style={styles.tagList}>
            {amenities.map((item) => (
              <View key={item} style={styles.tag}>
                <Text style={styles.tagText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomPrice}>{formattedPrice}/đêm</Text>
          <Text style={styles.bottomMeta}>Cách Trường {formattedDistance}</Text>
        </View>
        <Pressable
          onPress={() => navigation.navigate('Booking', { homestay })}
          style={styles.ctaBtn}
        >
          <Text style={styles.ctaText}>Đặt phòng</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f4f7f6',
  },
  scroll: {
    padding: space.md,
    paddingBottom: 104,
    gap: 12,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f4f7f6',
    padding: space.md,
  },
  muted: {
    color: '#64748b',
    fontSize: 15,
  },
  hero: {
    backgroundColor: '#0f766e',
    borderRadius: 20,
    padding: 18,
    gap: 8,
  },
  areaPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.18)',
    color: '#f0fdfa',
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  title: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '800',
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  metricBlock: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 3,
  },
  metricCaption: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748b',
  },
  metricPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f766e',
  },
  metricDistance: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  metricNote: {
    fontSize: 11,
    color: '#94a3b8',
  },
  block: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 10,
  },
  blockTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: '#334155',
  },
  address: {
    fontSize: 12,
    color: '#64748b',
  },
  tagList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#f0fdfa',
    borderWidth: 1,
    borderColor: '#99f6e4',
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0f766e',
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  bottomPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f766e',
  },
  bottomMeta: {
    fontSize: 12,
    color: '#64748b',
  },
  ctaBtn: {
    backgroundColor: '#0f766e',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 14,
  },
  ctaText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
});