import { theme } from '../../styles/theme';

export const productCardStyles = {
  container: {
    position: 'relative',
    marginBottom: theme.spacing.sm,
    overflow: 'hidden',
    borderRadius: 1,
  },
  
  deleteBackground: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: `${theme.swipe.maxOffset}px`,
    backgroundColor: theme.colors.error,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.colors.white,
    zIndex: 0,
  },
  
  editBackground: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: `${theme.swipe.maxOffset}px`,
    backgroundColor: theme.colors.secondary,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.colors.white,
    zIndex: 0,
  },
  
  card: (swipeOffset, isSwiping) => ({
    padding: '5px',
    position: 'relative',
    display: 'flex',
    transform: `translateX(${swipeOffset}px)`,
    transition: isSwiping ? 'none' : `transform ${theme.animation.duration} ${theme.animation.easing}`,
    touchAction: 'pan-y', // Allow vertical scrolling
    zIndex: 1,
    backgroundColor: theme.colors.white,
    cursor: 'grab',
    gap: '10px',
    '&:active': {
      cursor: 'grabbing',
    },
  }),
  
  media: {
    width: theme.card.imageWidth,
    height: theme.card.imageHeight,
    objectFit: 'cover',
    flexShrink: 0,
  },
  
  content: {
    flex: 1,
    padding: 'unset !important',
  },
  
  title: {
    margin: 'unset !important'
  },
  
  description: {
    margin: 'unset !important'
  },
  
  price: {
  },
  
  editText: {
    fontWeight: 'bold',
  }
};