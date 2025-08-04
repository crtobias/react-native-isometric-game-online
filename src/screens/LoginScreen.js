import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useUser } from '../context/UserContext.js';

export default function LoginScreen({ navigation }) {
  const { login, register, sendVerificationEmail, user } = useUser();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user && !user.emailVerified) {
      setError('Por favor, verifica tu correo antes de iniciar sesión.');
    }
  }, [user]);

  const handleSubmit = async () => {
    setError('');
    setIsLoading(true);
    try {
      if (isRegister) {
        await register(email, password, nickname);
      } else {
        await login(email, password);
        navigation.replace('Game');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendVerification = async () => {
    try {
      await sendVerificationEmail(email);
      console.log("Correo de verificación enviado correctamente.");
    } catch (error) {
      console.error("Error al enviar correo de verificación:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isRegister ? 'Crear cuenta' : 'Iniciar sesión'}</Text>

      <TextInput
        placeholder="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      {isRegister && (
        <TextInput
          placeholder="Nickname"
          value={nickname}
          onChangeText={setNickname}
          style={styles.input}
        />
      )}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={isLoading}>
        <Text style={styles.buttonText}>{isRegister ? 'Registrarse' : 'Ingresar'}</Text>
      </TouchableOpacity>

      {isLoading && <ActivityIndicator color="#007AFF" size="small" style={{ marginTop: 10 }} />}

      {!user?.emailVerified && !isRegister && (
        <TouchableOpacity onPress={handleSendVerification} style={styles.linkContainer}>
          <Text style={styles.link}>¿No recibiste un correo? Reenviar verificación</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity onPress={() => setIsRegister(!isRegister)} style={styles.linkContainer}>
        <Text style={styles.link}>
          {isRegister ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
        </Text>
      </TouchableOpacity>

     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 100,
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    backgroundColor: '#f2f2f2',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  error: {
    color: '#cc0000',
    marginBottom: 10,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  linkContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  link: {
    color: '#007AFF',
    fontSize: 14,
  },
  secondaryButton: {
    marginTop: 30,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#555',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});
