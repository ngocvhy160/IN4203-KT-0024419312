import { useMemo, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { space } from '../theme';
import type { Homestay } from '../types';

type BookingRecord = {
  id: string;
  homestayName: string;
  customerName: string;
  phone: string;
  nights: number;
  breakfast: boolean;
  total: number;
};

const BREAKFAST_PER_NIGHT = 30000;
let sessionBookings: BookingRecord[] = [];

export default function BookingScreen({ navigation, route }: any) {
  const homestay: Homestay | undefined = route?.params?.homestay;
  const pricePerNight = Number(homestay?.price ?? 0);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [nights, setNights] = useState(1);
  const [breakfast, setBreakfast] = useState(false);

  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [history, setHistory] = useState<BookingRecord[]>(sessionBookings);

  const totalAmount = useMemo(() => {
    const breakfastCost = breakfast ? BREAKFAST_PER_NIGHT * nights : 0;
    return pricePerNight * nights + breakfastCost;
  }, [pricePerNight, nights, breakfast]);

  const validateAndOpenModal = () => {
    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim();

    const nextNameErr = trimmedName ? '' : 'Vui lòng nhập họ tên.';
    const nextPhoneErr = /^0\d{9}$/.test(trimmedPhone)
      ? ''
      : 'Số điện thoại gồm 10 chữ số và bắt đầu bằng 0.';

    setNameError(nextNameErr);
    setPhoneError(nextPhoneErr);

    if (!nextNameErr && !nextPhoneErr) {
      setModalVisible(true);
    }
  };

  const handleConfirm = () => {
    const record: BookingRecord = {
      id: String(Date.now()),
      homestayName: homestay?.name ?? 'Homestay',
      customerName: customerName.trim(),
      phone: phone.trim(),
      nights,
      breakfast,
      total: totalAmount,
    };

    sessionBookings = [record, ...sessionBookings];
    setHistory(sessionBookings);
    setModalVisible(false);

    Alert.alert('Thành công', 'Đặt phòng thành công!', [
      {
        text: 'OK',
        onPress: () => navigation.popToTop(),
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.summaryCard}>
        <Text style={styles.homestayTitle}>{homestay?.name ?? 'Homestay'}</Text>
        <Text style={styles.subText}>
          {homestay?.area ?? ''} · {pricePerNight.toLocaleString('vi-VN')} đ/đêm
        </Text>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.label}>Họ tên</Text>
        <TextInput
          value={customerName}
          onChangeText={(t) => {
            setCustomerName(t);
            if (nameError) setNameError('');
          }}
          placeholder="Nhập họ tên khách"
          placeholderTextColor="#94a3b8"
          style={[styles.input, nameError ? styles.inputError : null]}
        />
        {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

        <Text style={styles.label}>Số điện thoại</Text>
        <TextInput
          value={phone}
          onChangeText={(t) => {
            setPhone(t);
            if (phoneError) setPhoneError('');
          }}
          placeholder="Ví dụ: 0912345678"
          placeholderTextColor="#94a3b8"
          keyboardType="phone-pad"
          maxLength={10}
          style={[styles.input, phoneError ? styles.inputError : null]}
        />
        {phoneError ? <Text style={styles.errorText}>{phoneError}</Text> : null}

        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.label}>Số đêm</Text>
            <Text style={styles.hintText}>Tối thiểu 1 đêm</Text>
          </View>
          <View style={styles.stepper}>
            <Pressable
              onPress={() => setNights((n) => Math.max(1, n - 1))}
              style={styles.stepBtn}
            >
              <Text style={styles.stepText}>-</Text>
            </Pressable>
            <Text style={styles.stepValue}>{nights}</Text>
            <Pressable
              onPress={() => setNights((n) => n + 1)}
              style={styles.stepBtn}
            >
              <Text style={styles.stepText}>+</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.label}>Có ăn sáng</Text>
            <Text style={styles.hintText}>
              +{BREAKFAST_PER_NIGHT.toLocaleString('vi-VN')} đ / đêm
            </Text>
          </View>
          <Switch
            value={breakfast}
            onValueChange={setBreakfast}
            trackColor={{ false: '#cbd5e1', true: '#5eead4' }}
            thumbColor={breakfast ? '#0f766e' : '#f8fafc'}
          />
        </View>

        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>Tạm tính tổng tiền</Text>
          <Text style={styles.totalValue}>
            {totalAmount.toLocaleString('vi-VN')} đ
          </Text>
        </View>

        <Pressable onPress={validateAndOpenModal} style={styles.submitBtn}>
          <Text style={styles.submitText}>Xác nhận đặt phòng</Text>
        </Pressable>
      </View>

      {history.length > 0 ? (
        <View style={styles.historyCard}>
          <Text style={styles.sectionTitle}>Lịch sử đặt trong phiên</Text>
          {history.map((item) => (
            <View key={item.id} style={styles.historyRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.historyName}>
                  {item.homestayName} ({item.nights} đêm)
                </Text>
                <Text style={styles.historySub}>
                  {item.customerName} · {item.phone} ·{' '}
                  {item.breakfast ? 'Có ăn sáng' : 'Không ăn sáng'}
                </Text>
              </View>
              <Text style={styles.historyTotal}>
                {item.total.toLocaleString('vi-VN')} đ
              </Text>
            </View>
          ))}
        </View>
      ) : null}

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Tóm tắt đặt phòng</Text>
            <Text style={styles.modalLine}>Homestay: {homestay?.name}</Text>
            <Text style={styles.modalLine}>Họ tên: {customerName.trim()}</Text>
            <Text style={styles.modalLine}>Số điện thoại: {phone.trim()}</Text>
            <Text style={styles.modalLine}>Số đêm: {nights}</Text>
            <Text style={styles.modalLine}>
              Ăn sáng: {breakfast ? 'Có' : 'Không'}
            </Text>
            <Text style={styles.modalTotal}>
              Tổng: {totalAmount.toLocaleString('vi-VN')} đ
            </Text>

            <View style={styles.modalActions}>
              <Pressable
                onPress={() => setModalVisible(false)}
                style={styles.cancelBtn}
              >
                <Text style={styles.cancelText}>Huỷ</Text>
              </Pressable>
              <Pressable onPress={handleConfirm} style={styles.confirmBtn}>
                <Text style={styles.confirmText}>Đồng ý</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: space.md,
    paddingBottom: 32,
    gap: 12,
    backgroundColor: '#f4f7f6',
  },
  summaryCard: {
    backgroundColor: '#0f766e',
    borderRadius: 18,
    padding: 16,
    gap: 4,
  },
  homestayTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
  },
  subText: {
    color: '#ccfbf1',
    fontSize: 13,
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 4,
  },
  hintText: {
    fontSize: 12,
    color: '#64748b',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0f172a',
    backgroundColor: '#f8fafc',
  },
  inputError: {
    borderColor: '#e11d48',
    backgroundColor: '#fff1f2',
  },
  errorText: {
    color: '#e11d48',
    fontSize: 12,
    fontWeight: '600',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  stepBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#f0fdfa',
    borderWidth: 1,
    borderColor: '#0f766e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    color: '#0f766e',
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 20,
  },
  stepValue: {
    minWidth: 24,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
  },
  totalBox: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f0fdfa',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#99f6e4',
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f766e',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f766e',
  },
  submitBtn: {
    marginTop: 6,
    backgroundColor: '#0f766e',
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
  },
  submitText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
  historyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    gap: 8,
  },
  historyName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  historySub: {
    fontSize: 12,
    color: '#64748b',
  },
  historyTotal: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0f766e',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    gap: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 4,
  },
  modalLine: {
    fontSize: 14,
    color: '#334155',
  },
  modalTotal: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f766e',
    marginTop: 4,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    alignItems: 'center',
  },
  cancelText: {
    color: '#334155',
    fontWeight: '700',
  },
  confirmBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#0f766e',
    alignItems: 'center',
  },
  confirmText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});