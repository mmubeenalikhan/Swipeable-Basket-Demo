import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from '@mui/material';
import { deleteDialogStyles } from './DeleteDialog.styles';

export const DeleteDialog = ({ open, product, onClose, onConfirm }) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle sx={deleteDialogStyles.title}>
        Confirm Delete
      </DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to delete {product?.title}?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button 
          onClick={onClose}
          sx={deleteDialogStyles.cancelButton}
        >
          Cancel
        </Button>
        <Button 
          onClick={onConfirm} 
          color="error" 
          variant="contained"
          sx={deleteDialogStyles.deleteButton}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};