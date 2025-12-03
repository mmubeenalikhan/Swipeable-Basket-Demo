import React from 'react';
import { Typography, Box } from '@mui/material';
import { ProductCard } from '../ProductCard/ProductCard';
import { productListStyles } from './ProductList.styles';

export const ProductList = ({ products, onDeleteRequest, onEditRequest, handleConfirmDelete }) => {
  return (
    <Box>
      <Typography 
        variant="body2" 
        color="text.secondary" 
        sx={productListStyles.instructions}
      >
        Swipe left to delete • Swipe right to edit
      </Typography>
      
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onDelete={onDeleteRequest}
          onEdit={onEditRequest}
          handleConfirmDelete={handleConfirmDelete}
        />
      ))}
    </Box>
  );
};