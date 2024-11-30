import { theme } from '../../styles/theme';

export const headerStyles = {
  appBar: {
    backgroundColor: theme.colors.white,
    boxShadow: 1,
  },
  
  title: {
    flexGrow: 1,
    textAlign: 'center',
    color: theme.colors.basketTitle,
    fontWeight: 'bold',
  },
  
  addButton: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.white,
    '&:hover': {
      backgroundColor: theme.colors.primaryDark,
    },
  }
};