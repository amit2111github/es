import React from 'react';
import CreateProduct from './components/CreateProduct';
import Search from './components/Search';

function App() {
  return (
    <div className="container">
      <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', background: 'linear-gradient(to right, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Elastic Product Manager
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage and Search Products with ElasticSearch</p>
      </header>
      
      <main style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <section>
          <CreateProduct />
        </section>
        
        <section>
          <Search />
        </section>
      </main>
    </div>
  );
}

export default App;
