import React from 'react';
import { AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import { Add } from '@mui/icons-material';
import { headerStyles } from './Header.styles';

export const Header = ({ onAddProduct }) => {
  return (
    <AppBar position="sticky" sx={headerStyles.appBar}>
      <Toolbar>
        <Typography variant="h5" component="div" sx={headerStyles.title}>
          Basket
        </Typography>
        <IconButton
          color="primary"
          onClick={onAddProduct}
          sx={headerStyles.addButton}
          aria-label="Add product"
        >
          <Add />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};