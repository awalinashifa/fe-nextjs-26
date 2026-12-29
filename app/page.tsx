import { products } from './data/products';
import Link from 'next/link';

const categories = [
  {
    name: 'Food & Beverages',
    subtitle: 'A little taste of happiness',
    image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900',
  },
  {
    name: 'Electronics',
    subtitle: 'Technology for everyday life',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900',
  },
  {
    name: 'Fashion',
    subtitle: 'Express your own style',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900',
  },
  {
    name: 'Home & Living',
    subtitle: 'Make yourself at home',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F2EA] text-[#493629]">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-16 py-6 border-b border-[#E8DCCB]">
        <Link href="/" className="text-2xl tracking-[0.25em] font-serif font-bold">
          ALYNE
        </Link>

        <div className="hidden md:flex gap-10 text-sm tracking-wide">
          <Link href="/">Home</Link>
          <Link href="/product">Shop</Link>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </div>

        <Link
          href="/product"
          className="border border-[#98765B] px-5 py-2 text-xs tracking-widest hover:bg-[#493629] hover:text-white transition"
        >
          SHOP NOW
        </Link>
      </nav>

      
{/* Hero */}
<section className="grid md:grid-cols-2 min-h-[570px] gap-6 px-6 md:px-10 py-6">
  <div className="flex flex-col justify-center px-2 md:px-10 py-12">
    <p className="text-xs tracking-[0.3em] uppercase text-[#98765B] mb-6">
      Welcome to Alyne Store
    </p>

    <h1 className="font-serif text-5xl md:text-7xl leading-tight">
      Discover Your
      <br />
      Everyday
      <br />
      <span className="italic text-[#98765B]">Essentials.</span>
    </h1>

    <p className="mt-7 text-[#806D5C] leading-7 max-w-md">
      Find beautiful things for your everyday moments.
      From delightful treats to lifestyle essentials,
      everything starts here.
    </p>

    <Link
      href="/product"
      className="mt-9 inline-block w-fit bg-[#493629] text-white px-8 py-4 text-xs tracking-[0.2em] hover:bg-[#98765B] transition"
    >
      EXPLORE COLLECTION
    </Link>
  </div>

  <div
    className="min-h-[400px] md:min-h-full rounded-2xl bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200')",
    }}
  />
</section>


      {/* Categories */}
      <section id="categories" className="px-6 md:px-16 py-20">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] text-[#98765B] uppercase">
            Find What You Love
          </p>
          <h2 className="font-serif text-4xl mt-3">
            Shop by Categories
          </h2>
          <p className="text-sm text-[#806D5C] mt-3">
            Explore our collections made for your everyday life.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              href="/product"
              key={category.name}
              className="group"
            >
              <div className="overflow-hidden aspect-[4/5] bg-[#E8DCCB]">
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition duration-500"
                  style={{ backgroundImage: `url('${category.image}')` }}
                />
              </div>

              <h3 className="font-serif text-xl mt-4">
                {category.name}
              </h3>
              <p className="text-xs text-[#806D5C] mt-1">
                {category.subtitle}
              </p>
            </Link>
          ))}
        </div>
      </section>


{/* Featured Products */}
<section className="px-6 md:px-16 py-20">
  <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
    <div>
      <p className="text-xs tracking-[0.3em] text-[#98765B] uppercase">
        Our Selection
      </p>
      <h2 className="font-serif text-4xl mt-3">
        Featured Products
      </h2>
      <p className="text-sm text-[#806D5C] mt-3">
        A few lovely things we picked just for you.
      </p>
    </div>

    <Link
      href="/product"
      className="text-xs tracking-widest border-b border-[#98765B] pb-2 hover:text-[#98765B]"
    >
      VIEW ALL PRODUCTS →
    </Link>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {products.slice(0, 3).map((product, index) => {
      const images = [
        'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800',
        'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800',
        'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800',
      ];

      return (
        <div key={product.id} className="group">
          <div className="aspect-[4/5] overflow-hidden bg-[#E8DCCB]">
            <div
              className="w-full h-full bg-cover bg-center group-hover:scale-105 transition duration-500"
              style={{ backgroundImage: `url('${images[index]}')` }}
            />
          </div>

          <div className="flex justify-between items-start mt-5">
            <div>
              <p className="text-xs text-[#98765B] uppercase tracking-widest">
                {product.category}
              </p>
              <h3 className="font-serif text-xl mt-2">
                {product.name}
              </h3>
            </div>

            <p className="text-sm font-medium">
              Rp {product.price.toLocaleString('id-ID')}
            </p>
          </div>

          <p className="text-xs text-[#806D5C] mt-2">
            {product.stock > 0 ? 'Available' : 'Out of stock'}
          </p>
        </div>
      );
    })}
  </div>
</section>

      {/* About */}
      <section id="about" className="bg-[#E8DCCB] px-6 md:px-16 py-20 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-[#98765B]">
          A Little About Us
        </p>
        <h2 className="font-serif text-4xl mt-4">
          Everyday Finds, Lovely Moments.
        </h2>
        <p className="max-w-xl mx-auto text-sm text-[#66513F] leading-7 mt-5">
          Alyne Store brings together different collections
          to make shopping simple, enjoyable, and inspiring.
          Find something lovely for every part of your day.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-[#493629] text-[#F7F2EA] px-6 md:px-16 py-10">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl tracking-[0.25em]">
              ALYNE
            </h2>
            <p className="text-xs text-[#D8C6B2] mt-3">
              Lovely finds for everyday life.
            </p>
          </div>

          <p className="text-xs text-[#D8C6B2] self-end">
            © 2026 Alyne Store. All rights reserved.
          </p>
        </div>
      </footer>

    </main>
  );
}
