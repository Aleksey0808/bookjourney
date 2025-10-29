// screens/InfoBookScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import LinearGradient from 'react-native-linear-gradient';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const InfoBookScreen = ({ navigation, route }) => {
  const { bookId } = route.params;
  const { books, deleteBooks } = useGame();

  const book = books.find(b => b.id === bookId);
  const [progressModalVisible, setProgressModalVisible] = useState(false);

  if (!book) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>Book not found</Text>
      </SafeAreaView>
    );
  }

  const progress = book.totalPages > 0
    ? Math.min((book.page / book.totalPages) * 100, 100)
    : 0;

  const handleDelete = () => {
    deleteBooks(bookId);
    navigation.goBack();
  };

  return (
    <LinearGradient 
      colors={['#1d2442ff', '#121626']}
      style={styles.background}>
      <Header navigation={navigation} title="Book Details" />

      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.hero}>
            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.author}>by {book.author}</Text>
            {book.year && <Text style={styles.year}>Published in {book.year}</Text>}
          </View>
          <View style={styles.progressCircleContainer}>
            <View style={styles.progressCircle}>
              <Text style={styles.progressPercent}>{Math.round(progress)}%</Text>
            </View>
            <View style={styles.progressStats}>
              <Text style={styles.statLabel}>Pages Read</Text>
              <Text style={styles.statValue}>{book.page} / {book.totalPages}</Text>
            </View>
          </View>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
          </View>

          <View style={styles.statusContainer}>
            <Text style={styles.statusLabel}>Status</Text>
            <View style={[styles.statusBadge, styles[`status_${book.status}`]]}>
              <Text style={styles.statusText}>{book.status}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => navigation.navigate('AddBook', { bookId })}
          >
            <Feather name="edit-2" size={20} color="#fff" />
            <Text style={styles.editButtonText}>Edit Book</Text>
          </TouchableOpacity>
          {book.notes ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Notes</Text>
              <View style={styles.notesBox}>
                <Text style={styles.notesText}>{book.notes}</Text>
              </View>
            </View>
          ) : null}
          {book.quotes?.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Favorite Quotes</Text>
              <FlatList
                data={book.quotes}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                  <View style={styles.quoteCard}>
                    <Text style={styles.quoteText}>“{item.text}”</Text>
                  </View>
                )}
                showsVerticalScrollIndicator={false}
                style={styles.quotesList}
              />
            </View>
          )}
        </ScrollView>
        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <MaterialIcons name="delete-forever" size={24} color="#fff" />
            <Text style={styles.deleteText}>Delete Book</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  background: { 
    flex: 1 
  },
  container: { 
    flex: 1 
  },
  scrollContent: { 
    padding: 20, 
    paddingBottom: 100 
  },
  hero: { 
    alignItems: 'center', 
    marginBottom: 32 
  },
  title: { 
    fontSize: 32, 
    fontWeight: '800', 
    color: '#fff', 
    textAlign: 'center', 
    lineHeight: 38 
  },
  author: { 
    fontSize: 20, 
    color: '#FF7B00', 
    fontWeight: '600', 
    marginTop: 8 
  },
  year: { 
    fontSize: 16, 
    color: '#aaa', 
    marginTop: 4 
  },
  progressCircleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  progressCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,123,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#FF7B00',
  },
  progressPercent: { 
    fontSize: 28, 
    fontWeight: '700', 
    color: '#FF7B00' 
  },
  progressStats: {
     marginLeft: 20 
    },
  statLabel: { 
    fontSize: 16, 
    color: '#ccc' 
  },
  statValue: { 
    fontSize: 18, 
    fontWeight: '600', 
    color: '#fff', 
    marginTop: 4 
  },
  progressBarContainer: { 
    marginBottom: 28 
  },
  progressBar: { 
    height: 12, 
    backgroundColor: '#333', 
    borderRadius: 6, 
    overflow: 'hidden' 
  },
  progressFill: { 
    height: '100%', 
    backgroundColor: '#FF7B00', 
    borderRadius: 6 
  },
  statusContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginBottom: 24 
  },
  statusLabel: { 
    fontSize: 16, 
    color: '#ccc', 
    marginRight: 12 
  },
  statusBadge: { 
    paddingHorizontal: 16, 
    paddingVertical: 8, 
    borderRadius: 30 
  },
  status_Planned: { 
    backgroundColor: '#004085' 
  },
  status_Reading: {
    backgroundColor: '#155724' 
  },
  status_Finished: { 
    backgroundColor: '#721c24' 
  },
  statusText: { 
    color: '#fff', 
    fontWeight: '600', 
    fontSize: 14 
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF7B00',
    paddingVertical: 14,
    borderRadius: 30,
    marginBottom: 32,
  },
  editButtonText: { 
    color: '#fff', 
    fontWeight: '600', 
    fontSize: 16, 
    marginLeft: 8 
  },
  section: { 
    marginBottom: 32 
  },
  sectionTitle: { 
    fontSize: 22, 
    fontWeight: '700', 
    color: '#fff', 
    marginBottom: 16, 
    textAlign: 'center' 
  },
  notesBox: {
    backgroundColor: 'rgba(42,42,52,0.8)',
    padding: 20,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#444',
  },
  notesText: { 
    color: '#fff', 
    fontSize: 16, 
    lineHeight: 24, 
    fontStyle: 'italic' 
  },
  quotesList: { 
    maxHeight: 300 
  },
  quoteCard: {
    backgroundColor: 'rgba(42,42,52,0.8)',
    padding: 16,
    borderRadius: 30,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF7B00',
  },
  quoteText: { 
    color: '#fff', 
    fontSize: 16, 
    fontStyle: 'italic', 
    lineHeight: 22 
  },
  bottomActions: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,68,68,0.2)',
    paddingVertical: 14,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#ff4444',
    marginBottom: 20,
  },
  deleteText: { 
    color: '#ff6b6b', 
    fontWeight: '600', 
    fontSize: 16, 
    marginLeft: 8 
  },
  error: { 
    color: '#ff6b6b', 
    textAlign: 'center', 
    marginTop: 50, 
    fontSize: 18 
  },
});

export default InfoBookScreen;