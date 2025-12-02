import React, { useState } from 'react';
import { Box, Container } from '@mui/material';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { Header } from './components/Header/Header';
import { EmptyState } from './components/EmptyState/EmptyState';
import { ProductList } from './components/ProductList/ProductList';
import { DeleteDialog } from './components/DeleteDialog/DeleteDialog';

import { getRandomProduct } from './data/products';
import { toastHelpers } from './utils/toastHelpers';

import { appStyles } from './App.styles';

export default function App() {
  const [basket, setBasket] = useState([]);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, product: null });
  const [nextId, setNextId] = useState(1000);

  const handleAddProduct = () => {
    const randomProduct = getRandomProduct();
    const newProduct = {
      ...randomProduct,
      id: nextId,
    };
    
    setBasket([...basket, newProduct]);
    setNextId(nextId + 1);
    toastHelpers.productAdded(randomProduct.title);
  };

  const handleDeleteRequest = (product) => {
    setDeleteDialog({ open: true, product });
  };

  const handleConfirmDelete = (product) => {
    const productToDelete = deleteDialog.product || product
    if (productToDelete) {
      setBasket(basket.filter(item => item.id !== productToDelete.id));
      toastHelpers.productDeleted();
      setDeleteDialog({ open: false, product: null });
    }
  };

  const handleCloseDialog = () => {
    setDeleteDialog({ open: false, product: null });
  };

  const handleEditRequest = (product) => {
    toastHelpers.editAttempt(product.title);
  };

  return (
    <Box sx={appStyles.root}>
      <Header onAddProduct={handleAddProduct} />

      <Container maxWidth="md" sx={appStyles.container}>
        {basket.length === 0 ? (
          <EmptyState />
        ) : (
          <ProductList
            products={basket}
            onDeleteRequest={handleDeleteRequest}
            onEditRequest={handleEditRequest}
            handleConfirmDelete={handleConfirmDelete}
          />
        )}
      </Container>

      <DeleteDialog
        open={deleteDialog.open}
        product={deleteDialog.product}
        onClose={handleCloseDialog}
        onConfirm={handleConfirmDelete}
      />

      <ToastContainer
        position="bottom-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        draggable
        pauseOnHover
        theme="light"
      />
    </Box>
  );
}