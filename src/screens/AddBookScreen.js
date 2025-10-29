import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import { Picker } from '@react-native-picker/picker';
import Header from '../components/Header';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const AddBookScreen = ({ navigation, route }) => {
  const { books, addBooks, updateBooks } = useGame();
  const bookId = route.params?.bookId; 
  const isEditing = !!bookId;

  const bookToEdit = isEditing ? books.find((book) => book.id === bookId) : null;

  const [title, setTitle] = useState(bookToEdit?.title || '');
  const [author, setAuthor] = useState(bookToEdit?.author || '');
  const [totalPages, setTotalPages] = useState(bookToEdit?.totalPages?.toString() || '');
  const [year, setYear] = useState(bookToEdit?.year || '');
  const [status, setStatus] = useState(bookToEdit?.status || 'Planned');
  const [notes, setNotes] = useState(bookToEdit?.notes || '');

  const statusOptions = ['Planned', 'Reading', 'Read'];

  const handleSave = () => {
    if (!title.trim() || !author.trim()) {
      alert('Title and author are required!');
      return;
    }

    const bookData = {
      title: title.trim(),
      author: author.trim(),
      totalPages: parseInt(totalPages) || 0,
      year: year.trim(),
      status,
      notes: notes.trim(),
      page: isEditing ? bookToEdit.page : 0, 
    };

    if (isEditing) {
      updateBooks(bookId, bookData);
    } else {
      addBooks(bookData);
    }

    navigation.goBack();
  };

  const titleScreen = isEditing ? 'Edit book' : 'Add book';

  return (
    <LinearGradient
          style={styles.background}
          colors={['#1d2442ff', '#121626']}
        >
        <Header navigation={navigation} title={titleScreen} />
    <SafeAreaView style={styles.container}>
      <ScrollView style={{flex: 1}}>
        <View style={styles.form}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.label}>Author</Text>
          <TextInput
            style={styles.input}
            value={author}
            onChangeText={setAuthor}
          />

          <Text style={styles.label}>Total number of pages</Text>
          <TextInput
            style={styles.input}
            value={totalPages}
            onChangeText={setTotalPages}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Year of publication</Text>
          <TextInput
            style={styles.input}
            value={year}
            onChangeText={setYear}
            keyboardType="numeric"
          />
          <Text style={styles.label}>Notes</Text>
          <TextInput
            style={[styles.input, {height: 80,}]}
            value={notes}
            onChangeText={setNotes}
            multiline
          />

          <Text style={styles.label}>Status</Text>
          <View style={styles.statusButtons}>
            {statusOptions.map((option) => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.statusButton,
                  status === option && styles.statusButtonActive,
                ]}
                onPress={() => setStatus(option)}
              >
                <Text
                  style={[
                    styles.statusButtonText,
                    status === option && styles.statusButtonTextActive,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        </ScrollView>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
        
    </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    // marginTop: -20,
  },
  form: {
    flex: 1,
    gap: 14,
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#90d3d4ff',
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#FF7B00',
    padding: 12,
    fontSize: 16,
    color: '#292933',
    height: 50,
  },
  statusButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
statusButton: {
  flex: 1,
  paddingVertical: 12,
  paddingHorizontal: 8,
  marginHorizontal: 4,
  backgroundColor: '#333',
  borderRadius: 30,
  borderWidth: 2,
  borderColor: '#444',
  alignItems: 'center',
},
  statusButtonActive: {
    backgroundColor: '#FF7B00',
    borderColor: '#FF7B00',
  },
  statusButtonText: {
    color: '#aaa',
    fontSize: 14,
    fontWeight: '600',
  },
  statusButtonTextActive: {
    color: '#fff',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 'auto',
    marginBottom: 20,
  },
  saveButton: {
    backgroundColor: '#FF7B00',
    borderRadius: 30,
    padding: 12,
    flex: 1,
    marginRight: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#555',
    borderRadius: 30,
    padding: 12,
    flex: 1,
    marginLeft: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AddBookScreen;