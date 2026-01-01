import React, { useState, useEffect, useRef } from 'react';
import { getAutoSuggestions, searchProducts } from '../api';
import ProductList from './ProductList';

const Search = () => {
  const [term, setTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Debounce timeout ref
  const debounceRef = useRef(null);

  const fetchSuggestions = async (searchTerm) => {
    if (!searchTerm.trim()) {
      setSuggestions([]);
      return;
    }

    try {
      const response = await getAutoSuggestions(searchTerm);
      console.log(response.data);
      // Assuming response.data is an array of strings or objects with a field to display
      // Based on typical ES auto-suggest, it might return array of hits
      // Let's assume it returns { data: [...] } and we map it.
      // The backend says: return res.json(response.data);
      // It depends on what ES returns. Usually it's hits.
      // Let's store the whole response or extract names.
      // I'll assume for now it returns a list of suggested terms or products.
      setSuggestions(response.data.data || []);
    } catch (err) {
      console.error('Auto-suggestion error:', err);
    }
  };

  const handleCreateSearch = async (searchTerm) => {
    setLoading(true);
    setShowSuggestions(false);
    try {
      const response = await searchProducts(searchTerm);
      // Backend: return res.json({ ...data, data: enrichedProduct });
      setResults(response.data.data || []);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setTerm(value);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (value.length > 0) {
      debounceRef.current = setTimeout(() => {
        fetchSuggestions(value);
        setShowSuggestions(true);
      }, 300); // 300ms debounce
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    // If suggestion is an object, use a name field, otherwise use it directly
    const suggestionText =
      typeof suggestion === 'object'
        ? suggestion.name || suggestion.text
        : suggestion;

    setTerm(suggestionText);
    setShowSuggestions(false);
    handleCreateSearch(suggestionText);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleCreateSearch(term);
  };

  return (
    <div className='search-container'>
      <div className='card'>
        <h2>Product Search</h2>
        <form onSubmit={handleSubmit} style={{ position: 'relative' }}>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <div style={{ position: 'relative', flexGrow: 1 }}>
              <input
                type='text'
                value={term}
                onChange={handleChange}
                onFocus={() => {
                  if (term) setShowSuggestions(true);
                }}
                // Delay hiding suggestions to allow click event to fire
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                placeholder='Search products...'
                autoComplete='off'
              />

              {showSuggestions && suggestions.length > 0 && (
                <ul
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderTop: 'none',
                    borderRadius:
                      '0 0 var(--border-radius) var(--border-radius)',
                    listStyle: 'none',
                    zIndex: 10,
                    maxHeight: '200px',
                    overflowY: 'auto',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                >
                  {suggestions.map((item, index) => (
                    <li
                      key={index}
                      onClick={() => handleSuggestionClick(item)}
                      style={{
                        padding: '0.8rem',
                        cursor: 'pointer',
                        borderBottom: '1px solid var(--border-color)',
                        transition: 'background-color 0.2s',
                        color: 'var(--text-primary)',
                      }}
                      onMouseEnter={(e) =>
                        (e.target.style.backgroundColor = 'var(--bg-primary)')
                      }
                      onMouseLeave={(e) =>
                        (e.target.style.backgroundColor = 'transparent')
                      }
                    >
                      {/* Render item appropriately assuming it might be string or object */}
                      {typeof item === 'object'
                        ? item.name || JSON.stringify(item)
                        : item}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button type='submit' disabled={loading}>
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </form>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3
          style={{
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '0.5rem',
          }}
        >
          Results
        </h3>
        <ProductList products={results} />
      </div>
    </div>
  );
};

export default Search;
