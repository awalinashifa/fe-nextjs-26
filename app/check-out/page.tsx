import React from 'react';
import ProductCard from '../components/ProductCard';
import BackButton from '../components/BackButton';
import Navbar from '../components/Navbar';

export default function page() {
  return (
    <div>
        <Navbar />
        <ProductCard name="Kopi Arabika" price={45000} stock={20} />
        <BackButton className='mt-6'/>
    </div>
  )
}

