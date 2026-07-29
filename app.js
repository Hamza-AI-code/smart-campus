import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  SafeAreaView,
  StatusBar,
} from 'react-native';

export default function App() {
  const [role, setRole] = useState(null);
  const [showModal, setShowModal] = useState(true);

  const selectRole = (selectedRole) => {
    setRole(selectedRole);
    setShowModal(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* ===== MODAL ROLE SELECTION ===== */}
      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.universityTitle}>Université yy</Text>
            <Text style={styles.subtitle}>Sélectionnez votre profil</Text>

            <TouchableOpacity
              style={styles.roleButton}
              onPress={() => selectRole('Étudiant')}
            >
              <Text style={styles.roleText}>🎓 Étudiant</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.roleButton}
              onPress={() => selectRole('Enseignant')}
            >
              <Text style={styles.roleText}>👨‍🏫 Enseignant</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ===== LOGIN SCREEN ===== */}
      {!showModal && (
        <View style={styles.loginContainer}>
          <Text style={styles.loginTitle}>
            Connexion {role}
          </Text>
          <TouchableOpacity
  onPress={() => {
    setShowModal(true);
    setRole(null);
  }}
  style={{
    position: 'absolute',
    bottom: 25,
    left: 20,
  }}
>
  <Text style={{ color: '#0a1f44', fontSize: 16 }}>
    ← Retour
  </Text>
</TouchableOpacity>

          <Text style={styles.loginSubtitle}>
            Bienvenue à l’Université Al yy
          </Text>

          <TextInput
            placeholder="Email universitaire"
            placeholderTextColor="#999"
            style={styles.input}
          />

          <TextInput
            placeholder="Mot de passe"
            placeholderTextColor="#999"
            secureTextEntry
            style={styles.input}
          />

          <TouchableOpacity style={styles.loginButton}>
            <Text style={styles.loginButtonText}>Se connecter</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

/* =======================
   STYLES
======================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a1f44', // bleu foncé
  },

  /* Modal */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContainer: {
    backgroundColor: '#f8f9fa', // blanc cassé
    width: '85%',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
  },

  universityTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0a1f44',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: '#555',
    marginBottom: 25,
  },

  roleButton: {
    width: '100%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#0a1f44',
    marginTop: 15,
    alignItems: 'center',
  },

  roleText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0a1f44',
  },

  /* Login */
  loginContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    marginTop: 40,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 30,
  },

  loginTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0a1f44',
    marginBottom: 5,
  },

  loginSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 30,
  },

  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },

  loginButton: {
    backgroundColor: '#0a1f44',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },

  loginButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
});


