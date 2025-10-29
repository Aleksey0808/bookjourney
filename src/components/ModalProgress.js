import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  StyleSheet,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useGame } from '../context/GameContext';
import LinearGradient from 'react-native-linear-gradient';

const ModalProgress = ({ visible, onClose, bookId }) => {
  const { books, updateBooks } = useGame();

  const currentBook = books.find((book) => book.id === bookId);

  const [page, setPage] = useState('');
  const [status, setStatus] = useState('Planned');

  useEffect(() => {
    if (currentBook && visible) {
      setPage(currentBook.page?.toString() || '');
      setStatus(currentBook.status || 'Planned');
    }
  }, [currentBook, visible]);

  const handleSave = () => {
  if (!bookId || !currentBook) return;

  const addedPages = parseInt(page, 10);
  if (isNaN(addedPages) || addedPages <= 0) {
    alert('Enter a positive number of pages');
    return;
  }

  const currentPage = currentBook.page || 0;
  const newPage = currentPage + addedPages;

  if (currentBook.totalPages && newPage > currentBook.totalPages) {
    alert(`Cannot exceed ${currentBook.totalPages} pages`);
    return;
  }

  updateBooks(bookId, {
    page: newPage,
    status,
  });
  setPage('')
  setStatus('Planned')
  onClose();
};

  if (!visible || !currentBook) {
    return null;
  }

  const statusOptions = ['Planned', 'Reading', 'Read'];

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View
          style={styles.modalContent}
        >
          <Text style={styles.modalHeader}>Edit progress</Text>

          <Text style={styles.label}>Pages read</Text>
          <TextInput
            style={styles.input}
            value={page}
            onChangeText={setPage}
            placeholder="0"
            placeholderTextColor="#888"
            keyboardType="numeric"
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

          <View style={styles.modalButtons}>
            <TouchableOpacity style={styles.modalButtonCancel} onPress={onClose}>
              <Text style={[styles.modalButtonText, {color: '#fff'}]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalButtonSave} onPress={handleSave}>
              <Text style={styles.modalButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1C1C24',
    padding: 24,
    borderRadius: 16,
    width: '85%',
    borderWidth: 2,
    borderColor: '#FF7B00',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  modalHeader: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FF7B00',
    textAlign: 'center',
    marginBottom: 20,
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#90d3d4ff',
    color: '#000',
    borderRadius: 30,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#444',
  },
  statusButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 4,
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
    fontSize: 12,
    fontWeight: '600',
  },
  statusButtonTextActive: {
    color: '#fff',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 20,
  },
  modalButtonCancel: {
    backgroundColor: '#555',
    padding: 12,
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
  },
  modalButtonSave: {
    backgroundColor: '#FF7B00',
    padding: 12,
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ModalProgress;