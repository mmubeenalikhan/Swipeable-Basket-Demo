import React from 'react';
import { Box, Typography } from '@mui/material';
import { emptyStateStyles } from './EmptyState.styles';

export const EmptyState = () => {
  return (
    <Box sx={emptyStateStyles.container}>
      <Typography variant="h6" sx={emptyStateStyles.title}>
        Your basket is empty
      </Typography>
      <Typography 
        variant="body2" 
        color="text.secondary" 
        sx={emptyStateStyles.subtitle}
      >
        Tap the + button to add products
      </Typography>
      <Typography 
        variant="body2" 
        color="text.secondary" 
        sx={emptyStateStyles.instructions}
      >
        Swipe left to delete • Swipe right to edit
      </Typography>
    </Box>
  );
};