export const theme = {
  colors: {
    primary: '#1976d2',
    primaryDark: '#1565c0',
    secondary: '#2196f3',
    error: '#f44336',
    success: '#4caf50',
    warning: '#ff9800',
    background: '#f5f5f5',
    white: '#ffffff',
    basketTitle: '#ff0000',
    text: {
      primary: 'rgba(0, 0, 0, 0.87)',
      secondary: 'rgba(0, 0, 0, 0.6)',
    }
  },
  
  spacing: {
    xs: 1,
    sm: 2,
    md: 3,
    lg: 4,
    xl: 8,
  },
  
  swipe: {
    maxOffset: 120,        // Maximum swipe distance in pixels
    actionThreshold: 80,   // Minimum distance to trigger action
    directionThreshold: 30, // Minimum horizontal distance to activate swipe
    deltaThreshold: 20,    // Minimum movement to register swipe
  },
  
  animation: {
    duration: '0.3s',
    easing: 'ease-out',
  },
  
  card: {
    imageWidth: 120,
    imageHeight: 120,
  }
};