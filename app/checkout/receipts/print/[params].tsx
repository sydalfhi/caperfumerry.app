import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';

const PrintReceipt = () => {

  const {
    id,
    ware_code,
    receiptData,
    subtotal,
    discountTotal,
    total
  } = useLocalSearchParams();
;
const parsedReceiptData = receiptData ? JSON.parse(receiptData) : [];

  // Format tanggal untuk struk
  const formatDate = () => {
    const options = { 
      weekday: 'short', 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date().toLocaleDateString('en-US', options);
  };


  return (
    <View style={styles.container}>
      {/* Header Toko */}
      <View style={styles.header}>
        <MaterialCommunityIcons name="shopping" size={24} color="#000" />
        <Text style={styles.storeName}>MY SHOP</Text>
        <Text style={styles.storeAddress}>Jl. Contoh No. 123, Kota Anda</Text>
        <Text style={styles.storePhone}>Telp: (021) 123-4567</Text>
      </View>

      {/* Informasi Transaksi */}
      <View style={styles.transactionInfo}>
        <Text style={styles.receiptTitle}>RECEIPT</Text>
        <View style={styles.divider} />
        
        <View style={styles.infoRow}>
          <Text>No. Transaksi:</Text>
          <Text style={styles.boldText}>{parsedReceiptData[0]?.id}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text>Tanggal:</Text>
          <Text style={styles.boldText}>{formatDate()}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text>Kasir:</Text>
          <Text style={styles.boldText}>{ware_code}</Text>
        </View>
      </View>

      {/* Daftar Item */}
      <View style={styles.itemsSection}>
        <View style={[styles.row, styles.headerRow]}>
          <Text style={styles.headerText}>Item</Text>
          <Text style={styles.headerText}>Qty</Text>
          <Text style={styles.headerText}>Price</Text>
        </View>
    {parsedReceiptData.map((item) => (
        <View key={item.mtrl_code} style={styles.itemRow}>
          <Text style={styles.itemName}>{item.mtrl_name}</Text>
          <Text style={styles.itemQty}>{item.outgoing_qty} {item.unit_code}</Text>
          <Text style={styles.itemPrice}>Rp {item.price_sell.toLocaleString()}</Text>
        </View>
      ))}
      </View>

      {/* Total Pembayaran */}
      <View style={styles.paymentSummary}>
        <View style={styles.summaryRow}>
          <Text>Subtotal:</Text>
          <Text>Rp {subtotal.toLocaleString()}</Text>
        </View>
        
        {discountTotal > 0 && (
          <View style={styles.summaryRow}>
            <Text>Discount:</Text>
            <Text style={styles.discountText}>-Rp {discountTotal.toLocaleString()}</Text>
          </View>
        )}
        
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>TOTAL:</Text>
          <Text style={styles.totalAmount}>Rp {total.toLocaleString()}</Text>
        </View>
      </View>

      {/* Footer Struk */}
      <View style={styles.footer}>
        <Feather name="check-circle" size={16} color="#000" />
        <Text style={styles.thankYou}>TERIMA KASIH</Text>
        <Text style={styles.footerText}>Barang yang sudah dibeli tidak dapat ditukar/dikembalikan</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    maxWidth: 320, // Lebar optimal untuk struk
    backgroundColor: 'white',
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  storeName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
  storeAddress: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 2,
  },
  storePhone: {
    fontSize: 12,
    marginTop: 2,
  },
  transactionInfo: {
    marginBottom: 16,
  },
  receiptTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    marginVertical: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  boldText: {
    fontWeight: 'bold',
  },
  itemsSection: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerRow: {
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 4,
    marginBottom: 4,
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 12,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  itemName: {
    flex: 2,
  },
  itemQty: {
    flex: 1,
    textAlign: 'center',
  },
  itemPrice: {
    flex: 1,
    textAlign: 'right',
  },
  paymentSummary: {
    borderTopWidth: 1,
    borderTopColor: '#000',
    paddingTop: 8,
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  discountText: {
    color: 'red',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingTop: 8,
  },
  totalLabel: {
    fontWeight: 'bold',
  },
  totalAmount: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  footer: {
    alignItems: 'center',
    marginTop: 16,
  },
  thankYou: {
    fontWeight: 'bold',
    marginVertical: 8,
  },
  footerText: {
    fontSize: 10,
    textAlign: 'center',
    marginTop: 4,
  },
});

export default PrintReceipt;