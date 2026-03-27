import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { signupStyles as styles } from '../styles/signupStyles';

export default function SignupScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = () => {
    if (name && email && password) {
      router.replace('feed');
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Top-right decorative logo circle */}
      <View style={styles.logoCircleWrapper}>
        <View style={styles.logoCircle}>
          <Image
            source={require('../assets/images/logo.jpeg')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Spacer so content clears the logo */}
        <View style={styles.logoSpacer} />

        {/* Header */}
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Create new{'\n'}Account</Text>
          <View style={styles.loginLink}>
            <Text style={styles.loginText}>Already Registered? </Text>
            <TouchableOpacity onPress={() => router.replace('login')} activeOpacity={0.7}>
              <Text style={styles.loginTextLink}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Please enter your name</Text>
            <TextInput
              style={styles.input}
              placeholder="Leona Silva"
              value={name}
              onChangeText={setName}
              placeholderTextColor="#aaa"
              autoCapitalize="words"
              returnKeyType="next"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Please enter Email</Text>
            <TextInput
              style={styles.input}
              placeholder="leonasilva@gmail.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#aaa"
              returnKeyType="next"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Please enter Password</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholderTextColor="#aaa"
              returnKeyType="done"
              onSubmitEditing={handleSignup}
            />
          </View>
        </View>

        {/* Sign Up Button */}
        <TouchableOpacity
          style={styles.signupButton}
          onPress={handleSignup}
          activeOpacity={0.85}
        >
          <Text style={styles.signupButtonText}>SIGN UP</Text>
        </TouchableOpacity>

        {/* Bottom padding so content scrolls above the blobs */}
        <View style={{ height: 200 }} />
      </ScrollView>

      {/* Decorative bottom blobs */}
      <View style={[styles.blob, styles.blobPink]} />
      <View style={[styles.blob, styles.blobPurple]} />
    </KeyboardAvoidingView>
  );
}