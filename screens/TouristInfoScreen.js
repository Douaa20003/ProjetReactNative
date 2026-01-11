import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Modal,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { saveFavoritePlace, getFavoritePlaces } from '../utils/storage';
import { colors, spacing, borderRadius, typography } from '../styles/theme';
import Chatbot from '../components/Chatbot';

// Activités au Maroc
const moroccoActivities = [
  {
    id: 'ma1',
    name: 'Désert du Sahara',
    location: 'Merzouga, Maroc',
    description: 'Expérience inoubliable dans les dunes de sable doré. Nuit sous les étoiles dans un campement berbère.',
    image: '🏜️',
    category: 'Aventure',
    rating: 4.9,
    price: 'À partir de 800 MAD',
    duration: '2-3 jours',
  },
  {
    id: 'ma2',
    name: 'Médina de Fès',
    location: 'Fès, Maroc',
    description: 'Découvrez la plus grande médina du monde, classée au patrimoine de l\'UNESCO. Labyrinthe de ruelles historiques.',
    image: '🏛️',
    category: 'Culture',
    rating: 4.8,
    price: 'Gratuit',
    duration: '1 jour',
  },
  {
    id: 'ma3',
    name: 'Jardin Majorelle',
    location: 'Marrakech, Maroc',
    description: 'Jardin botanique emblématique avec sa villa bleue. Oasis de paix au cœur de la ville rouge.',
    image: '🌺',
    category: 'Nature',
    rating: 4.7,
    price: '70 MAD',
    duration: '2 heures',
  },
  {
    id: 'ma4',
    name: 'Cascades d\'Ouzoud',
    location: 'Azilal, Maroc',
    description: 'Magnifiques cascades de 110 mètres de hauteur. Randonnée et baignade dans un cadre naturel exceptionnel.',
    image: '💧',
    category: 'Nature',
    rating: 4.8,
    price: '20 MAD',
    duration: '1 jour',
  },
  {
    id: 'ma5',
    name: 'Chefchaouen',
    location: 'Chefchaouen, Maroc',
    description: 'La ville bleue du Maroc. Découvrez ses ruelles peintes en bleu et son architecture andalouse unique.',
    image: '🔵',
    category: 'Culture',
    rating: 4.9,
    price: 'Gratuit',
    duration: '1-2 jours',
  },
  {
    id: 'ma6',
    name: 'Plage de Legzira',
    location: 'Sidi Ifni, Maroc',
    description: 'Arches naturelles spectaculaires sur une plage de sable rouge. Un paysage unique au monde.',
    image: '🌊',
    category: 'Nature',
    rating: 4.7,
    price: 'Gratuit',
    duration: '1 jour',
  },
  {
    id: 'ma7',
    name: 'Kasbah Aït Benhaddou',
    location: 'Ouarzazate, Maroc',
    description: 'Ksar fortifié classé UNESCO. Site de tournage de nombreux films hollywoodiens.',
    image: '🏰',
    category: 'Culture',
    rating: 4.8,
    price: '50 MAD',
    duration: '3 heures',
  },
  {
    id: 'ma8',
    name: 'Souk de Marrakech',
    location: 'Marrakech, Maroc',
    description: 'Marché traditionnel animé jour et nuit. Artisanat, épices, cuir et bien plus dans un cadre authentique.',
    image: '🛍️',
    category: 'Shopping',
    rating: 4.6,
    price: 'Gratuit',
    duration: '2-3 heures',
  },
  {
    id: 'ma9',
    name: 'Atlas Mountains Trekking',
    location: 'Haut Atlas, Maroc',
    description: 'Randonnée dans les montagnes de l\'Atlas. Découvrez les villages berbères et les paysages montagneux.',
    image: '⛰️',
    category: 'Aventure',
    rating: 4.9,
    price: 'À partir de 600 MAD',
    duration: '2-5 jours',
  },
  {
    id: 'ma10',
    name: 'Hammam Traditionnel',
    location: 'Partout au Maroc',
    description: 'Expérience de bain traditionnel marocain. Détente et purification dans un cadre authentique.',
    image: '🛁',
    category: 'Bien-être',
    rating: 4.7,
    price: 'À partir de 100 MAD',
    duration: '1-2 heures',
  },
];

// Activités internationales
const internationalActivities = [
  {
    id: 'int1',
    name: 'Tour Eiffel',
    location: 'Paris, France',
    description: 'Monument emblématique de Paris. Vue panoramique sur la ville depuis le sommet.',
    image: '🗼',
    category: 'Monument',
    rating: 4.8,
    price: 'À partir de 26€',
    duration: '2-3 heures',
  },
  {
    id: 'int2',
    name: 'Colisée',
    location: 'Rome, Italie',
    description: 'Amphithéâtre antique le plus grand jamais construit. Symbole de la Rome antique.',
    image: '🏛️',
    category: 'Histoire',
    rating: 4.7,
    price: 'À partir de 16€',
    duration: '2 heures',
  },
  {
    id: 'int3',
    name: 'Sagrada Familia',
    location: 'Barcelone, Espagne',
    description: 'Basilique moderniste conçue par Antoni Gaudí. Chef-d\'œuvre architectural unique.',
    image: '⛪',
    category: 'Architecture',
    rating: 4.9,
    price: 'À partir de 26€',
    duration: '2 heures',
  },
  {
    id: 'int4',
    name: 'Machu Picchu',
    location: 'Pérou',
    description: 'Citadelle inca perchée dans les Andes. Site archéologique majeur et vue imprenable.',
    image: '⛰️',
    category: 'Archéologie',
    rating: 4.9,
    price: 'À partir de 152$',
    duration: '1 jour',
  },
  {
    id: 'int5',
    name: 'Statue de la Liberté',
    location: 'New York, USA',
    description: 'Symbole de liberté et de démocratie. Visite de Liberty Island et Ellis Island.',
    image: '🗽',
    category: 'Monument',
    rating: 4.8,
    price: 'À partir de 24$',
    duration: '3 heures',
  },
  {
    id: 'int6',
    name: 'Taj Mahal',
    location: 'Agra, Inde',
    description: 'Mausolée de marbre blanc, l\'une des sept merveilles du monde. Architecture moghole exceptionnelle.',
    image: '🕌',
    category: 'Monument',
    rating: 4.9,
    price: 'À partir de 1100₹',
    duration: '3 heures',
  },
  {
    id: 'int7',
    name: 'Grande Muraille de Chine',
    location: 'Chine',
    description: 'Fortification millénaire s\'étendant sur des milliers de kilomètres. Patrimoine mondial UNESCO.',
    image: '🧱',
    category: 'Histoire',
    rating: 4.8,
    price: 'À partir de 45¥',
    duration: '4-6 heures',
  },
  {
    id: 'int8',
    name: 'Pyramides de Gizeh',
    location: 'Le Caire, Égypte',
    description: 'Les trois grandes pyramides et le Sphinx. Découvrez l\'ancienne civilisation égyptienne.',
    image: '🔺',
    category: 'Archéologie',
    rating: 4.7,
    price: 'À partir de 200 EGP',
    duration: '3-4 heures',
  },
  {
    id: 'int9',
    name: 'Santorini',
    location: 'Grèce',
    description: 'Île volcanique aux maisons blanches et bleues. Couchers de soleil spectaculaires.',
    image: '🏝️',
    category: 'Nature',
    rating: 4.9,
    price: 'Variable',
    duration: '2-3 jours',
  },
  {
    id: 'int10',
    name: 'Aurores Boréales',
    location: 'Norvège, Islande',
    description: 'Phénomène naturel spectaculaire. Observation des lumières dansantes dans le ciel arctique.',
    image: '🌌',
    category: 'Nature',
    rating: 4.9,
    price: 'À partir de 150€',
    duration: '1 soirée',
  },
  {
    id: 'int11',
    name: 'Dubai Burj Khalifa',
    location: 'Dubai, Émirats Arabes Unis',
    description: 'Plus haute tour du monde. Vue à 360° sur Dubai depuis l\'observatoire au 124ème étage.',
    image: '🏗️',
    category: 'Architecture',
    rating: 4.8,
    price: 'À partir de 149 AED',
    duration: '2 heures',
  },
  {
    id: 'int12',
    name: 'Safari en Afrique',
    location: 'Kenya, Tanzanie',
    description: 'Observation de la faune sauvage africaine. Lions, éléphants, girafes dans leur habitat naturel.',
    image: '🦁',
    category: 'Aventure',
    rating: 4.9,
    price: 'À partir de 500$',
    duration: '3-7 jours',
  },
];

const allActivities = [...moroccoActivities, ...internationalActivities];

export default function TouristInfoScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showChatbot, setShowChatbot] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const categories = ['Tous', 'Maroc', 'International', 'Culture', 'Nature', 'Aventure', 'Monument'];

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    const data = await getFavoritePlaces();
    setFavorites(data);
  };

  const handleAddFavorite = async (place) => {
    const isFavorite = favorites.some(fav => fav.id === place.id);
    if (isFavorite) {
      Alert.alert('Info', 'Ce lieu est déjà dans vos favoris');
      return;
    }

    const success = await saveFavoritePlace(place);
    if (success) {
      Alert.alert('✅ Succès', 'Lieu ajouté aux favoris!');
      loadFavorites();
    }
  };

  const getFilteredActivities = () => {
    let filtered = allActivities;

    if (selectedCategory === 'Maroc') {
      filtered = moroccoActivities;
    } else if (selectedCategory === 'International') {
      filtered = internationalActivities;
    } else if (selectedCategory !== 'Tous') {
      filtered = allActivities.filter(activity => activity.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(place =>
        place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        place.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const renderActivityCard = ({ item }) => (
    <TouchableOpacity
      style={styles.activityCard}
      onPress={() => setSelectedPlace(item)}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={['#667EEA', '#764BA2']}
        style={styles.cardGradient}
      >
        <View style={styles.cardContent}>
          <View style={styles.activityImageContainer}>
            <Text style={styles.activityEmoji}>{item.image}</Text>
          </View>
          <View style={styles.activityInfo}>
            <View style={styles.activityHeader}>
              <Text style={styles.activityName} numberOfLines={1}>{item.name}</Text>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={styles.rating}>{item.rating}</Text>
              </View>
            </View>
            <Text style={styles.activityLocation} numberOfLines={1}>
              <Ionicons name="location" size={14} color={colors.white} /> {item.location}
            </Text>
            <Text style={styles.activityDescription} numberOfLines={2}>
              {item.description}
            </Text>
            <View style={styles.activityFooter}>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>{item.category}</Text>
              </View>
              <View style={styles.priceContainer}>
                <Text style={styles.priceText}>{item.price}</Text>
              </View>
            </View>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667EEA', '#764BA2']}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
          <Text style={styles.title}>🌍 Activités Touristiques</Text>
          <Text style={styles.subtitle}>Découvrez le Maroc et le monde</Text>
        </View>
      </LinearGradient>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={colors.textLight} />
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher une activité..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.textLight}
          />
        </View>
      </View>

      <View style={styles.categoriesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryChipText,
                selectedCategory === category && styles.categoryChipTextActive
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={getFilteredActivities()}
        renderItem={renderActivityCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={64} color={colors.textLight} />
            <Text style={styles.emptyText}>Aucune activité trouvée</Text>
          </View>
        }
      />

      {favorites.length > 0 && (
        <View style={styles.favoritesSection}>
          <Text style={styles.sectionTitle}>⭐ Mes favoris</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {favorites.map((place) => (
              <TouchableOpacity
                key={place.id}
                style={styles.favoriteCard}
                onPress={() => setSelectedPlace(place)}
              >
                <Text style={styles.favoriteEmoji}>{place.image}</Text>
                <Text style={styles.favoriteName} numberOfLines={1}>{place.name}</Text>
                <Text style={styles.favoriteLocation} numberOfLines={1}>{place.location}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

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
        visible={selectedPlace !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedPlace(null)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {selectedPlace && (
              <>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{selectedPlace.name}</Text>
                  <TouchableOpacity onPress={() => setSelectedPlace(null)}>
                    <Ionicons name="close" size={24} color={colors.text} />
                  </TouchableOpacity>
                </View>
                <ScrollView>
                  <LinearGradient
                    colors={['#667EEA', '#764BA2']}
                    style={styles.modalImageContainer}
                  >
                    <Text style={styles.modalEmoji}>{selectedPlace.image}</Text>
                  </LinearGradient>
                  <View style={styles.modalInfo}>
                    <View style={styles.modalLocationRow}>
                      <Ionicons name="location" size={20} color={colors.primary} />
                      <Text style={styles.modalLocation}>{selectedPlace.location}</Text>
                    </View>
                    <View style={styles.modalRatingRow}>
                      <View style={styles.modalRating}>
                        <Ionicons name="star" size={20} color="#FFD700" />
                        <Text style={styles.modalRatingText}>{selectedPlace.rating} / 5.0</Text>
                      </View>
                      <View style={styles.modalCategory}>
                        <Text style={styles.modalCategoryText}>{selectedPlace.category}</Text>
                      </View>
                    </View>
                    <View style={styles.modalDetails}>
                      <View style={styles.modalDetailItem}>
                        <Ionicons name="cash" size={18} color={colors.textLight} />
                        <Text style={styles.modalDetailText}>{selectedPlace.price}</Text>
                      </View>
                      <View style={styles.modalDetailItem}>
                        <Ionicons name="time" size={18} color={colors.textLight} />
                        <Text style={styles.modalDetailText}>{selectedPlace.duration}</Text>
                      </View>
                    </View>
                    <Text style={styles.modalDescription}>{selectedPlace.description}</Text>
                    <TouchableOpacity
                      style={styles.modalFavoriteButton}
                      onPress={() => {
                        handleAddFavorite(selectedPlace);
                        setSelectedPlace(null);
                      }}
                    >
                      <LinearGradient
                        colors={[colors.primary, colors.primaryDark]}
                        style={styles.modalFavoriteButtonGradient}
                      >
                        <Ionicons name="heart-outline" size={20} color={colors.white} />
                        <Text style={styles.modalFavoriteText}>Ajouter aux favoris</Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                </ScrollView>
              </>
            )}
          </View>
        </View>
      </Modal>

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
  searchContainer: {
    padding: spacing.lg,
    marginTop: -spacing.lg,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
    height: 50,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  searchInput: {
    flex: 1,
    marginLeft: spacing.sm,
    fontSize: 16,
    color: colors.text,
  },
  categoriesContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  categoriesScroll: {
    flexGrow: 0,
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.white,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryChipText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '600',
  },
  categoryChipTextActive: {
    color: colors.white,
  },
  listContent: {
    padding: spacing.lg,
    paddingTop: spacing.md,
  },
  activityCard: {
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  cardGradient: {
    padding: spacing.lg,
  },
  cardContent: {
    flexDirection: 'row',
  },
  activityImageContainer: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  activityEmoji: {
    fontSize: 40,
  },
  activityInfo: {
    flex: 1,
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  activityName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  rating: {
    marginLeft: spacing.xs,
    fontSize: 14,
    color: colors.white,
    fontWeight: '600',
  },
  activityLocation: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: spacing.sm,
  },
  activityDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: spacing.sm,
    lineHeight: 20,
  },
  activityFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  categoryText: {
    fontSize: 12,
    color: colors.white,
    fontWeight: '600',
  },
  priceContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  priceText: {
    fontSize: 12,
    color: colors.white,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl * 2,
  },
  emptyText: {
    fontSize: 18,
    color: colors.textLight,
    marginTop: spacing.md,
  },
  favoritesSection: {
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  favoriteCard: {
    width: 120,
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginRight: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  favoriteEmoji: {
    fontSize: 40,
    marginBottom: spacing.sm,
  },
  favoriteName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  favoriteLocation: {
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'center',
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
    height: '85%',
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
    flex: 1,
  },
  modalImageContainer: {
    height: 200,
    borderRadius: borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  modalEmoji: {
    fontSize: 80,
  },
  modalInfo: {
    padding: spacing.md,
  },
  modalLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  modalLocation: {
    fontSize: 16,
    color: colors.textLight,
    marginLeft: spacing.sm,
  },
  modalRatingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  modalRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalRatingText: {
    fontSize: 16,
    marginLeft: spacing.xs,
    fontWeight: '600',
    color: colors.text,
  },
  modalCategory: {
    backgroundColor: colors.primary + '20',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  modalCategoryText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
  },
  modalDetails: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  modalDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    flex: 1,
  },
  modalDetailText: {
    marginLeft: spacing.xs,
    fontSize: 14,
    color: colors.text,
    fontWeight: '600',
  },
  modalDescription: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  modalFavoriteButton: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  modalFavoriteButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
  },
  modalFavoriteText: {
    fontSize: 16,
    color: colors.white,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
});
