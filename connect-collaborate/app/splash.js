import { View, Image, Text, Animated, TouchableOpacity } from 'react-native';
import { useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import { splashStyles as styles } from '../styles/splashStyles';

export default function SplashScreen() {
  const router = useRouter();
  const dotOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animated dots
    Animated.loop(
      Animated.sequence([
        Animated.timing(dotOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(dotOpacity, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [dotOpacity]);

  const handleNavigateToLogin = () => {
    router.replace('login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.imageContainer}>
          <Image
            source={require('../assets/images/logo.jpeg')}
            style={styles.splashImage}
          />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>Connect Collaborate</Text>
          <Text style={styles.subtitle}>Bringing people together</Text>
          <Animated.Text style={[styles.animatedDot, { opacity: dotOpacity }]}>
            ●
          </Animated.Text>
        </View>

        <View style={styles.arrowButtonContainer}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={handleNavigateToLogin}
            activeOpacity={0.7}
          >
            <Text style={styles.arrowText}>→</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
