import AsyncStorage from '@react-native-async-storage/async-storage';

// Sauvegarder une réservation de vol
export const saveFlightReservation = async (reservation) => {
  try {
    const existingReservations = await getFlightReservations();
    const newReservations = [...existingReservations, {
      ...reservation,
      id: Date.now().toString(),
      date: new Date().toISOString()
    }];
    await AsyncStorage.setItem('flightReservations', JSON.stringify(newReservations));
    return true;
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error);
    return false;
  }
};

// Récupérer toutes les réservations
export const getFlightReservations = async () => {
  try {
    const data = await AsyncStorage.getItem('flightReservations');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erreur lors de la récupération:', error);
    return [];
  }
};

// Supprimer une réservation
export const deleteFlightReservation = async (id) => {
  try {
    const reservations = await getFlightReservations();
    const filtered = reservations.filter(r => r.id !== id);
    await AsyncStorage.setItem('flightReservations', JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Erreur lors de la suppression:', error);
    return false;
  }
};

// Sauvegarder des informations touristiques favorites
export const saveFavoritePlace = async (place) => {
  try {
    const favorites = await getFavoritePlaces();
    const newFavorites = [...favorites, {
      ...place,
      id: Date.now().toString(),
      date: new Date().toISOString()
    }];
    await AsyncStorage.setItem('favoritePlaces', JSON.stringify(newFavorites));
    return true;
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error);
    return false;
  }
};

// Récupérer les places favorites
export const getFavoritePlaces = async () => {
  try {
    const data = await AsyncStorage.getItem('favoritePlaces');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erreur lors de la récupération:', error);
    return [];
  }
};

