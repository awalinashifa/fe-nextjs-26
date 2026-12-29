
'use client';

import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { Button, TextField, Paper, Typography } from '@mui/material';
import type { Product } from '../data/products';

type Props = {
  onAdd: (product: Omit<Product, 'id'>) => void;
};

export default function ProductForm({ onAdd }: Props) {
  const [form, setForm] = useState({
    name: '',
    price: '',
    stock: '',
    description: '',
    category: '',
  });

  const [errors, setErrors] = useState({
    name: '',
    price: '',
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = {
      name: '',
      price: '',
    };

    if (!form.name.trim()) {
      newErrors.name = 'Nama produk wajib diisi';
    }

    if (!form.price || Number(form.price) < 1) {
      newErrors.price = 'Harga minimal Rp1';
    }

    setErrors(newErrors);

    if (newErrors.name || newErrors.price) return;

    onAdd({
      name: form.name.trim(),
      price: Number(form.price),
      stock: Number(form.stock) || 0,
      description: form.description,
      category: form.category || 'Produk',
    });

    setForm({
      name: '',
      price: '',
      stock: '',
      description: '',
      category: '',
    });
  };

  const fieldStyle = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '12px',
      backgroundColor: '#FFFFFF',
      '& fieldset': {
        borderColor: '#DCCBB8',
      },
      '&:hover fieldset': {
        borderColor: '#98765B',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#98765B',
      },
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: '#98765B',
    },
  };

  return (
    <Paper
      elevation={0}
      className="p-6 md:p-8 rounded-2xl border border-[#E8DCCB]"
      sx={{ backgroundColor: '#FFFCF7' }}
    >
      <div className="mb-7">
        <Typography
          variant="h5"
          sx={{
            fontFamily: 'Georgia, serif',
            fontWeight: 'bold',
            color: '#493629',
          }}
        >
          Add New Product
        </Typography>

        <Typography sx={{ color: '#806D5C', fontSize: '13px', mt: 1 }}>
          Tambahkan koleksi produk baru ke Alyne Store.
        </Typography>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">

        <TextField
          label="Nama Produk"
          name="name"
          placeholder="Masukkan nama produk"
          value={form.name}
          onChange={handleChange}
          error={!!errors.name}
          helperText={errors.name}
          fullWidth
          sx={fieldStyle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <TextField
            label="Harga (Rp)"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            error={!!errors.price}
            helperText={errors.price}
            fullWidth
            sx={fieldStyle}
          />

          <TextField
            label="Stok"
            name="stock"
            type="number"
            value={form.stock}
            onChange={handleChange}
            fullWidth
            sx={fieldStyle}
          />
        </div>

        <TextField
          label="Deskripsi"
          name="description"
          placeholder="Ceritakan sedikit tentang produk..."
          value={form.description}
          onChange={handleChange}
          multiline
          rows={3}
          fullWidth
          sx={fieldStyle}
        />

        <TextField
          label="Kategori"
          name="category"
          placeholder="Contoh: Food & Beverages"
          value={form.category}
          onChange={handleChange}
          fullWidth
          sx={fieldStyle}
        />

        <Button
          type="submit"
          variant="contained"
          sx={{
            backgroundColor: '#493629',
            '&:hover': { backgroundColor: '#98765B' },
            borderRadius: '12px',
            padding: '13px',
            fontWeight: 'bold',
            textTransform: 'none',
            fontSize: '14px',
            boxShadow: 'none',
          }}
        >
          + Add New Product
        </Button>

      </form>
    </Paper>
  );
}
