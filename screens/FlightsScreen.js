import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Modal,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { saveFlightReservation, getFlightReservations, deleteFlightReservation } from '../utils/storage';
import { colors, spacing, borderRadius, typography } from '../styles/theme';
import Chatbot from '../components/Chatbot';

// Liste de vols disponibles
const availableFlights = [
  { id: '1', from: 'Casablanca', to: 'Paris', airline: 'Royal Air Maroc', price: 450, time: '08:30', duration: '2h 45min', date: '15/03/2024' },
  { id: '2', from: 'Rabat', to: 'Dubai', airline: 'Emirates', price: 680, time: '14:20', duration: '6h 30min', date: '16/03/2024' },
  { id: '3', from: 'Marrakech', to: 'Londres', airline: 'British Airways', price: 520, time: '10:15', duration: '3h 20min', date: '17/03/2024' },
  { id: '4', from: 'Tanger', to: 'Barcelone', airline: 'Iberia', price: 320, time: '09:45', duration: '1h 30min', date: '18/03/2024' },
  { id: '5', from: 'Casablanca', to: 'New York', airline: 'Royal Air Maroc', price: 890, time: '22:00', duration: '8h 15min', date: '19/03/2024' },
  { id: '6', from: 'Agadir', to: 'Madrid', airline: 'Air Europa', price: 280, time: '11:30', duration: '2h 00min', date: '20/03/2024' },
  { id: '7', from: 'Fès', to: 'Rome', airline: 'Alitalia', price: 410, time: '13:15', duration: '3h 45min', date: '21/03/2024' },
  { id: '8', from: 'Casablanca', to: 'Istanbul', airline: 'Turkish Airlines', price: 550, time: '16:40', duration: '4h 20min', date: '22/03/2024' },
  { id: '9', from: 'Marrakech', to: 'Amsterdam', airline: 'KLM', price: 480, time: '07:20', duration: '3h 50min', date: '23/03/2024' },
  { id: '10', from: 'Rabat', to: 'Berlin', airline: 'Lufthansa', price: 520, time: '12:00', duration: '4h 10min', date: '24/03/2024' },
  { id: '11', from: 'Tanger', to: 'Lisbonne', airline: 'TAP Air Portugal', price: 290, time: '15:30', duration: '1h 45min', date: '25/03/2024' },
  { id: '12', from: 'Casablanca', to: 'Tokyo', airline: 'Qatar Airways', price: 1200, time: '01:30', duration: '14h 30min', date: '26/03/2024' },
];

export default function FlightsScreen() {
  const [departure, setDeparture] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [passengers, setPassengers] = useState('1');
  const [reservations, setReservations] = useState([]);
  const [showChatbot, setShowChatbot] = useState(false);
  const [filteredFlights, setFilteredFlights] = useState(availableFlights);
  const [showAvailableFlights, setShowAvailableFlights] = useState(true);

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    const data = await getFlightReservations();
    setReservations(data);
  };

  const handleSearch = () => {
    if (!departure && !destination) {
      setFilteredFlights(availableFlights);
      return;
    }

    const filtered = availableFlights.filter(flight => {
      const matchFrom = !departure || flight.from.toLowerCase().includes(departure.toLowerCase());
      const matchTo = !destination || flight.to.toLowerCase().includes(destination.toLowerCase());
      return matchFrom && matchTo;
    });

    setFilteredFlights(filtered);
  };

  const handleReservation = async (flight) => {
    const reservation = {
      departure: flight.from,
      destination: flight.to,
      date: flight.date,
      passengers: parseInt(passengers),
      airline: flight.airline,
      price: flight.price,
      time: flight.time,
      duration: flight.duration,
    };

    const success = await saveFlightReservation(reservation);
    if (success) {
      Alert.alert('✅ Succès', `Vol ${flight.from} → ${flight.to} réservé avec succès!`);
      loadReservations();
    } else {
      Alert.alert('❌ Erreur', 'Impossible d\'enregistrer la réservation');
    }
  };

  const handleDelete = async (id) => {
    Alert.alert(
      'Confirmer',
      'Voulez-vous supprimer cette réservation?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            await deleteFlightReservation(id);
            loadReservations();
          },
        },
      ]
    );
  };

  const renderFlightCard = ({ item }) => (
    <View style={styles.flightCard}>
      <View style={styles.flightHeader}>
        <View style={styles.flightRoute}>
          <View style={styles.cityContainer}>
            <Text style={styles.cityCode}>{item.from.substring(0, 3).toUpperCase()}</Text>
            <Text style={styles.cityName}>{item.from}</Text>
          </View>
          <View style={styles.flightIconContainer}>
            <Ionicons name="airplane" size={24} color={colors.primary} />
            <Text style={styles.duration}>{item.duration}</Text>
          </View>
          <View style={styles.cityContainer}>
            <Text style={styles.cityCode}>{item.to.substring(0, 3).toUpperCase()}</Text>
            <Text style={styles.cityName}>{item.to}</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.flightDetails}>
        <View style={styles.flightInfoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={16} color={colors.textLight} />
            <Text style={styles.infoText}>{item.time}</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="calendar-outline" size={16} color={colors.textLight} />
            <Text style={styles.infoText}>{item.date}</Text>
          </View>
        </View>
        <View style={styles.flightInfoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="airplane-outline" size={16} color={colors.textLight} />
            <Text style={styles.infoText}>{item.airline}</Text>
          </View>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>{item.price} MAD</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={styles.reserveButton}
        onPress={() => handleReservation(item)}
      >
        <Text style={styles.reserveButtonText}>Réserver maintenant</Text>
        <Ionicons name="arrow-forward" size={18} color={colors.white} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667EEA', '#764BA2']}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
          <Text style={styles.title}>✈️ Réserver un vol</Text>
          <Text style={styles.subtitle}>Trouvez les meilleures offres</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.searchSection}>
          <View style={styles.searchCard}>
            <View style={styles.inputRow}>
              <View style={styles.inputContainer}>
                <Ionicons name="airplane-outline" size={20} color={colors.primary} />
                <TextInput
                  style={styles.input}
                  placeholder="Départ"
                  value={departure}
                  onChangeText={setDeparture}
                  placeholderTextColor={colors.textLight}
                />
              </View>
              <TouchableOpacity
                style={styles.swapButton}
                onPress={() => {
                  const temp = departure;
                  setDeparture(destination);
                  setDestination(temp);
                }}
              >
                <Ionicons name="swap-horizontal" size={20} color={colors.white} />
              </TouchableOpacity>
              <View style={styles.inputContainer}>
                <Ionicons name="location" size={20} color={colors.primary} />
                <TextInput
                  style={styles.input}
                  placeholder="Destination"
                  value={destination}
                  onChangeText={setDestination}
                  placeholderTextColor={colors.textLight}
                />
              </View>
            </View>
            <View style={styles.inputRow}>
              <View style={styles.inputContainer}>
                <Ionicons name="calendar-outline" size={20} color={colors.primary} />
                <TextInput
                  style={styles.input}
                  placeholder="Date (JJ/MM/AAAA)"
                  value={date}
                  onChangeText={setDate}
                  placeholderTextColor={colors.textLight}
                />
              </View>
              <View style={styles.inputContainer}>
                <Ionicons name="people-outline" size={20} color={colors.primary} />
                <TextInput
                  style={styles.input}
                  placeholder="Passagers"
                  value={passengers}
                  onChangeText={setPassengers}
                  keyboardType="numeric"
                  placeholderTextColor={colors.textLight}
                />
              </View>
            </View>
            <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
              <LinearGradient
                colors={[colors.primary, colors.primaryDark]}
                style={styles.searchButtonGradient}
              >
                <Ionicons name="search" size={20} color={colors.white} />
                <Text style={styles.searchButtonText}>Rechercher</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {showAvailableFlights && (
          <View style={styles.flightsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>🛫 Vols disponibles</Text>
              <Text style={styles.flightsCount}>{filteredFlights.length} vols trouvés</Text>
            </View>
            <FlatList
              data={filteredFlights}
              renderItem={renderFlightCard}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
            />
          </View>
        )}

        {reservations.length > 0 && (
          <View style={styles.reservationsSection}>
            <Text style={styles.sectionTitle}>📋 Mes réservations</Text>
            {reservations.map((reservation) => (
              <View key={reservation.id} style={styles.reservationCard}>
                <View style={styles.reservationHeader}>
                  <View style={styles.reservationRoute}>
                    <View>
                      <Text style={styles.reservationCity}>{reservation.departure}</Text>
                      <Text style={styles.reservationLabel}>Départ</Text>
                    </View>
                    <Ionicons name="airplane" size={20} color={colors.primary} />
                    <View>
                      <Text style={styles.reservationCity}>{reservation.destination}</Text>
                      <Text style={styles.reservationLabel}>Arrivée</Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => handleDelete(reservation.id)}>
                    <Ionicons name="trash-outline" size={22} color={colors.error} />
                  </TouchableOpacity>
                </View>
                <View style={styles.reservationDetails}>
                  <View style={styles.reservationDetailItem}>
                    <Ionicons name="calendar" size={14} color={colors.textLight} />
                    <Text style={styles.reservationDetailText}>{reservation.date}</Text>
                  </View>
                  <View style={styles.reservationDetailItem}>
                    <Ionicons name="people" size={14} color={colors.textLight} />
                    <Text style={styles.reservationDetailText}>{reservation.passengers} passager(s)</Text>
                  </View>
                  {reservation.airline && (
                    <View style={styles.reservationDetailItem}>
                      <Ionicons name="airplane" size={14} color={colors.textLight} />
                      <Text style={styles.reservationDetailText}>{reservation.airline}</Text>
                    </View>
                  )}
                  {reservation.price && (
                    <View style={styles.reservationDetailItem}>
                      <Ionicons name="cash" size={14} color={colors.success} />
                      <Text style={[styles.reservationDetailText, { color: colors.success, fontWeight: '600' }]}>
                        {reservation.price} MAD
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <TouchableOpacity
        style={styles.chatbotButton}
        onPress={() => setShowChatbot(true)}
      >
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          style={styles.chatbotButtonGradient}
        >
          <Ionicons name="chatbubble-ellipses" size={24} color={colors.white} />
        </LinearGradient>
      </TouchableOpacity>

      <Modal
        visible={showChatbot}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowChatbot(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>💬 Assistant de voyage</Text>
              <TouchableOpacity onPress={() => setShowChatbot(false)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            <Chatbot />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerGradient: {
    paddingTop: 50,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  header: {
    marginTop: spacing.md,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  scrollView: {
    flex: 1,
  },
  searchSection: {
    padding: spacing.lg,
    marginTop: -spacing.lg,
  },
  searchCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    alignItems: 'center',
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    height: 50,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: {
    flex: 1,
    marginLeft: spacing.sm,
    fontSize: 16,
    color: colors.text,
  },
  swapButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.sm,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  searchButton: {
    marginTop: spacing.sm,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  searchButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
  },
  searchButtonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  flightsSection: {
    padding: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  flightsCount: {
    fontSize: 14,
    color: colors.textLight,
    fontWeight: '600',
  },
  flightCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  flightHeader: {
    marginBottom: spacing.md,
  },
  flightRoute: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cityContainer: {
    flex: 1,
    alignItems: 'center',
  },
  cityCode: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  cityName: {
    fontSize: 14,
    color: colors.textLight,
  },
  flightIconContainer: {
    alignItems: 'center',
    marginHorizontal: spacing.md,
  },
  duration: {
    fontSize: 12,
    color: colors.textLight,
    marginTop: spacing.xs,
  },
  flightDetails: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
    marginBottom: spacing.md,
  },
  flightInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  infoText: {
    marginLeft: spacing.xs,
    fontSize: 14,
    color: colors.textLight,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  reserveButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  reserveButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginRight: spacing.sm,
  },
  reservationsSection: {
    padding: spacing.lg,
  },
  reservationCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  reservationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  reservationRoute: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'space-around',
  },
  reservationCity: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  reservationLabel: {
    fontSize: 12,
    color: colors.textLight,
  },
  reservationDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  reservationDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  reservationDetailText: {
    marginLeft: spacing.xs,
    fontSize: 14,
    color: colors.textLight,
  },
  chatbotButton: {
    position: 'absolute',
    bottom: spacing.lg,
    right: spacing.lg,
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  chatbotButtonGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    height: '70%',
    padding: spacing.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
});
