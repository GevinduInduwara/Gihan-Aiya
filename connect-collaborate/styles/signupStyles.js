import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const PURPLE  = '#5B4FC3';
const PINK    = '#E91E8C';
const BLUE    = '#5B6FFF';
const BORDER  = '#222222';
const LABEL   = '#555555';
const WHITE   = '#FFFFFF';
const LIGHT   = '#F5F5F5';

export const signupStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
    overflow: 'hidden',
  },
  logoCircleWrapper: {
    position: 'absolute',
    top: 45,
    right: 20,
    zIndex: 100,
  },
  logoCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: PINK,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: PINK,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 15,
    overflow: 'hidden',
    borderWidth: 8,
    borderColor: WHITE,
  },
  logoImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    resizeMode: 'cover',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
    flexGrow: 1,
    justifyContent: 'center',
  },
  logoSpacer: {
    height: 0,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 40,
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: BLUE,
    textAlign: 'center',
    lineHeight: 56,
    letterSpacing: 0.5,
    marginBottom: 16,
  },
  loginLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginText: {
    fontSize: 14,
    color: BLUE,
    fontWeight: '400',
  },
  loginTextLink: {
    fontSize: 14,
    color: BLUE,
    fontWeight: '700',
  },
  form: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 22,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: LABEL,
    marginBottom: 10,
    marginLeft: 6,
  },
  input: {
    borderWidth: 2,
    borderColor: BORDER,
    borderRadius: 35,
    paddingVertical: 16,
    paddingHorizontal: 26,
    fontSize: 16,
    color: '#222',
    backgroundColor: WHITE,
    fontWeight: '500',
  },
  signupButton: {
    backgroundColor: PURPLE,
    borderRadius: 35,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    shadowColor: PURPLE,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 12,
  },
  signupButtonText: {
    color: WHITE,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  blob: {
    position: 'absolute',
    bottom: 0,
    height: 280,
    borderTopLeftRadius: 200,
    borderTopRightRadius: 140,
  },
  blobPink: {
    left: -60,
    right: width * 0.10,
    backgroundColor: PINK,
    zIndex: 1,
  },
  blobPurple: {
    left: width * 0.15,
    right: -60,
    backgroundColor: PURPLE,
    bottom: 40,
    opacity: 0.9,
    zIndex: 2,
  },
});
