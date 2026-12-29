
'use client';

import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Typography,
} from '@mui/material';

import type { Product } from '../data/products';

type Props = {
  items: Product[];
  onDelete: (id: number) => void;
};

export default function ProductTable({ items, onDelete }: Props) {
  return (
    <Paper
      elevation={0}
      className="rounded-2xl border border-[#E8DCCB] overflow-hidden"
      sx={{ backgroundColor: '#FFFCF7' }}
    >
      <div className="p-6">
        <Typography
          variant="h5"
          sx={{
            fontFamily: 'Georgia, serif',
            fontWeight: 'bold',
            color: '#493629',
          }}
        >
          Our Product Collection
        </Typography>

        <Typography sx={{ color: '#806D5C', fontSize: '13px', mt: 1 }}>
          Kelola semua produk yang tersedia di Alyne Store.
        </Typography>
      </div>

      <TableContainer sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: 650 }}>

          <TableHead>
            <TableRow
              sx={{
                backgroundColor: '#E8DCCB',
                '& th': {
                  color: '#493629',
                  fontWeight: 'bold',
                  borderBottom: '1px solid #DCCBB8',
                  whiteSpace: 'nowrap',
                },
              }}
            >
              <TableCell>Nama Produk</TableCell>
              <TableCell>Kategori</TableCell>
              <TableCell align="right">Harga</TableCell>
              <TableCell align="center">Stok</TableCell>
              <TableCell align="center">Aksi</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  align="center"
                  sx={{ py: 5, color: '#806D5C' }}
                >
                  Belum ada produk yang ditemukan.
                </TableCell>
              </TableRow>
            ) : (
              items.map((p) => (
                <TableRow
                  key={p.id}
                  hover
                  sx={{
                    '&:hover': {
                      backgroundColor: '#F7F2EA',
                    },
                    '& td': {
                      borderBottom: '1px solid #EFE6DA',
                      color: '#493629',
                    },
                  }}
                >
                  <TableCell sx={{ fontWeight: 600 }}>
                    {p.name}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={p.category || 'Produk'}
                      size="small"
                      sx={{
                        backgroundColor: '#E8DCCB',
                        color: '#66513F',
                        fontWeight: 500,
                      }}
                    />
                  </TableCell>

                  <TableCell align="right">
                    Rp {p.price.toLocaleString('id-ID')}
                  </TableCell>

                  <TableCell align="center">
                    <Chip
                      label={p.stock}
                      size="small"
                      sx={{
                        backgroundColor:
                          p.stock > 0 ? '#E5EBDD' : '#F3E1DC',
                        color:
                          p.stock > 0 ? '#536B48' : '#A34E40',
                        fontWeight: 'bold',
                      }}
                    />
                  </TableCell>

                  <TableCell align="center">
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => onDelete(p.id)}
                      sx={{
                        color: '#98665A',
                        borderColor: '#CBA99C',
                        borderRadius: '8px',
                        textTransform: 'none',
                        '&:hover': {
                          backgroundColor: '#F3E1DC',
                          borderColor: '#98665A',
                        },
                      }}
                    >
                      Hapus
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>

        </Table>
      </TableContainer>
    </Paper>
  );
}
