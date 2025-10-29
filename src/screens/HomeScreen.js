import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import LinearGradient from 'react-native-linear-gradient';
import Entypo from '@expo/vector-icons/Entypo';
import Fontisto from '@expo/vector-icons/Fontisto';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Feather from '@expo/vector-icons/Feather';
import ModalProgress from '../components/ModalProgress'
import AntDesign from '@expo/vector-icons/AntDesign';


const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { books, deleteBooks, addFavorites, removeFavorite, favorites } = useGame();
  const [page, setPage] = useState('');
  const [progressModalVisible, setProgressModalVisible] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState(null);
  const [sortByDate, setSortByDate] = useState()
  // console.log('favorites', favorites)

  const renderCard = ({ item }) => {
    const isFavorite = favorites.some(f => f.id === item.id);
    // console.log('isFavorite', isFavorite)

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('InfoBook', { bookId: item.id })}
      >
        <View style={styles.leftContent}>
          <Text style={styles.titleText}>{item.title || 'Untitled'}</Text>
          <Text style={styles.authorText}>{item.author || 'No author'}</Text>
          <Text style={styles.statusText}>Status: {item.status || 'Not specified'}</Text>
          <Text style={styles.progressText}>Progress: {item.page}/{item.totalPages}</Text>
        </View>
        <View style={styles.rightContent}>
          <View style={styles.wrapperCard}>
            <Text style={styles.dateText}>
              {new Date(item.createdAt).toLocaleDateString() || 'No date'}
            </Text>
            <TouchableOpacity
              onPress={() => {
                if (isFavorite) {
                  removeFavorite(item.id);
                } else {
                  addFavorites({
                    id: item.id,
                    title: item.title,
                    author: item.author,
                    cover: item.cover || null,
                  });
                }
              }}
            >
              <AntDesign
                name={"heart"}
                size={24}
                color={isFavorite ? "#937602ff" : "#2b63a8ff"}
              />
            </TouchableOpacity>
          </View>
          
          <View style={styles.wrapperCard}>
            <TouchableOpacity
              onPress={() => {
                setProgressModalVisible(true)
                setSelectedBookId(item.id);
              }}
            >
              <Feather name="edit" size={24} color="black" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                deleteBooks(item.id);
              }}
            >
              <AntDesign name="delete" size={24} color="#962121ff" />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <LinearGradient
          style={styles.background}
          colors={['#1d2442ff', '#121626']}
        >
    
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <Fontisto name="player-settings" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('About')}>
          <Entypo name="info-with-circle" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
      <SafeAreaView style={styles.safeContainer}>
        <View style={styles.sortButton}>
          <TouchableOpacity onPress={() => navigation.navigate('Favorites')}>
            <Fontisto name="favorite" size={24} color="#fff" />
          </TouchableOpacity>
        <TouchableOpacity onPress={() => setSortByDate(prev => !prev)}>
          <Feather name="calendar" size={24} color={sortByDate ? "#FF7B00" : "#fff"} />
        </TouchableOpacity>
      </View>
      <View style={styles.container}>
        <FlatList
          data={
            sortByDate
              ? [...books].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
              : books
          }
          keyExtractor={(item) => (item && item.id ? item.id.toString() : Math.random().toString())}
          renderItem={renderCard}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<Text style={styles.emptyText}>No books added</Text>}
        />
      </View>
      <View style={styles.wrapperButton}>
        <TouchableOpacity style={styles.newButton} onPress={() => navigation.navigate('AddBook')}>
          <FontAwesome6 name="add" size={24} color="#0f156eff" />
        </TouchableOpacity>
      </View>
      <ModalProgress 
        visible={progressModalVisible}
        onClose={() => {
        setProgressModalVisible(false);
        setSelectedBookId(null);
      }}
  bookId={selectedBookId}
      />
    </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    
  },
  safeContainer: { 
    flex: 1, 
    padding: 20,
  },
  sortButton: {
    marginBottom: 40,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginTop: 40,
  },
  headerIcon: {
    width: 32,
    height: 32,
  },
  container: {
    flex: 1,
    marginTop: -20,
  },
  list: {
    width: '100%',
  },
  listContent: {
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#FF7B00',
    backgroundColor: '#90d3d4ff',
    marginVertical: 8,
  },
  leftContent: {
    flex: 1,
    flexDirection: 'column',
    gap: 8,
  },
  rightContent: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 60,
  },
  wrapperCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  titleText: {
    color: '#1e1e72ff',
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 24,
  },
  authorText: {
    color: '#1e1e72ff',
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 20,
  },
  statusText: {
    color: '#1e1e72ff',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 18,
  },
  progressText: {
    color: '#1e1e72ff',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 18,
  },
  dateText: {
    color: '#1e1e72ff',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 18,
  },
  emptyText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
  wrapperButton: {
    width: '100%',
    alignItems: 'center',
  },
  newButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    height: 60,
    width: 60,
    backgroundColor: '#e1a409ff',
    borderRadius: 40,
  },
  newButtonIcon: {
  },
});

export default HomeScreen;