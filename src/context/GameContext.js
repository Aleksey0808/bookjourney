import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [books, setBooks] = useState([]); 
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedBooks = await AsyncStorage.getItem('books');
        if (savedBooks) setBooks(JSON.parse(savedBooks));
        const savedFavorites = await AsyncStorage.getItem('favorites');
        if (savedFavorites) setFavorites(JSON.parse(savedFavorites));

      } catch (e) {
        console.log('Error loading data from AsyncStorage:', e);
        setBooks([]);
        setFavorites([])
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('books', JSON.stringify(books));
        await AsyncStorage.setItem('favorites', JSON.stringify(favorites));
      } catch (e) {
        console.log('Error saving data to AsyncStorage:', e);
      }
    };
    saveData();
  }, [books, favorites]);

  const addFavorites = (favorite) => {
    const newFavorite = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...favorite,  
    };
    setFavorites(prev => [...prev, newFavorite]);
  };

  const removeFavorite = (id) => {
    setFavorites(prev => prev.filter(f => f.id !== id))
  };

  const addBooks = (book) => {
    const newBook = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      title: '',
      author: '',
      status: 'Planned',
      page: 0,
      year: '',
      totalPages: 0, 
      notes: '',
      ...book,
    };
    setBooks((prev) => [...prev, newBook]);
};
  
  const updateBooks = (id, updatedFields) => {
    setBooks((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...updatedFields } : item
      )
    );
  };

  const deleteBooks = (id) => {
    setBooks((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <GameContext.Provider
      value={{
        books,
        addBooks,
        updateBooks,
        deleteBooks,
        addFavorites,
        removeFavorite,
        favorites
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
