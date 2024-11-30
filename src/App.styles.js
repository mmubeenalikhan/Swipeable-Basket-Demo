import { theme } from './styles/theme';

export const appStyles = {
  root: {
    minHeight: '100vh',
    backgroundColor: theme.colors.background,
  },
  
  container: {
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.md,
  }
};