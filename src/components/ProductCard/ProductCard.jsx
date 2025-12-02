import React, {useState} from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
} from '@mui/material';
import { Delete } from '@mui/icons-material';
import { useSwipeHandler } from '../../hooks/useSwipeHandler';
import { productCardStyles } from './ProductCard.styles';

export const ProductCard = ({ product, onDelete, onEdit, handleConfirmDelete }) => {

  const [swippedProductDetails, setSwippedProductDetails] = useState({isRightSwipped: false, productId: null})

  const { handlers, swipeOffset, isSwiping } = useSwipeHandler(
    () => handleConfirmDelete(product), //if you want to show confirm modal first, call onDelete instead.
    () => {
      if(swippedProductDetails.isRightSwipped){
        setSwippedProductDetails({isRightSwipped: false, productId: null})
      } else {
        setSwippedProductDetails({isRightSwipped: true, productId: product.id})
      }
      onEdit(product)
    }
  );

  return (
    <Box sx={productCardStyles.container}>
      <Box sx={productCardStyles.deleteBackground}>
        <Delete fontSize="large" />
      </Box>

      <Box sx={productCardStyles.editBackground}>
        <Typography variant="body2" sx={productCardStyles.editText}>
          Edit
        </Typography>
      </Box>

      <Card
        {...handlers}
        sx={productCardStyles.card(swipeOffset, isSwiping, swippedProductDetails.isRightSwipped)}
        
      >
        <CardMedia
          component="img"
          sx={productCardStyles.media}
          image={product.image}
          alt={product.title}
        />
        <CardContent sx={productCardStyles.content}>
          <Typography 
            variant="h6" 
            component="div" 
            gutterBottom
            sx={productCardStyles.title}
          >
            {product.title}
          </Typography>
          <Typography 
            variant="body2" 
            color="text.secondary" 
            gutterBottom
            sx={productCardStyles.description}
          >
            {product.description}
          </Typography>
          <Typography 
            variant="h6" 
            color="primary" 
            sx={productCardStyles.price}
          >
            ${product.price.toFixed(2)}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};