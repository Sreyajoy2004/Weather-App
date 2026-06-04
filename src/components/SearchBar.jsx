import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';

const popularCities = [
  'Delhi',
  'Mumbai',
  'Bengaluru',
  'Chennai',
  'Kolkata',
  'Hyderabad',
  'Pune',
  'Ahmedabad',
  'Jaipur',
  'Lucknow',
  'Varanasi',
  'Goa',
  'Agra',
  'Udaipur',
  'Mysore',
  'Amritsar',
  'Chandigarh',
  'Surat',
  'Indore',
  'Coimbatore',
  'New York',
  'London',
  'Dubai',
  'Tokyo',
  'Seoul',
  'Paris',
  'Berlin',
  'Sydney',
  'Singapore',
  'Bangkok',
  'Toronto',
  'Los Angeles',
  'San Francisco',
  'Barcelona',
  'Rome',
  'Istanbul',
  'Amsterdam',
  'Mexico City',
  'Cape Town',
  'Vancouver',
  'Lisbon',
  'Prague',
  'Vienna',
  'Madrid',
  'Moscow',
  'Seville',
  'Helsinki',
];

const SearchBar = ({ onSearch, loading, variant = 'default', resetKey, recentCities = [] }) => {
  const [city, setCity] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const hideTimerRef = useRef(null);
  const isSearchPage = variant === 'search';

  useEffect(() => {
    setCity('');
    setShowSuggestions(false);
    return () => window.clearTimeout(hideTimerRef.current);
  }, [resetKey]);

  const normalizedQuery = city.trim().toLowerCase();
  const uniqueSuggestions = Array.from(
    new Set([...recentCities, ...popularCities])
  );

  const exactMatches = uniqueSuggestions.filter((suggestion) =>
    normalizedQuery !== '' && suggestion.toLowerCase() === normalizedQuery
  );

  const prefixMatches = uniqueSuggestions.filter((suggestion) => {
    const lower = suggestion.toLowerCase();
    return (
      normalizedQuery !== '' &&
      lower.startsWith(normalizedQuery) &&
      lower !== normalizedQuery
    );
  });

  const containsMatches = uniqueSuggestions.filter((suggestion) => {
    const lower = suggestion.toLowerCase();
    return (
      normalizedQuery !== '' &&
      !lower.startsWith(normalizedQuery) &&
      lower.includes(normalizedQuery)
    );
  });

  const suggestionList =
    normalizedQuery === ''
      ? [...recentCities, ...popularCities.filter((item) => !recentCities.includes(item))].slice(0, 12)
      : [...exactMatches, ...prefixMatches, ...containsMatches].slice(0, 12);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity('');
      setShowSuggestions(false);
    }
  };

  const handleCitySuggestion = (suggestion) => {
    window.clearTimeout(hideTimerRef.current);
    onSearch(suggestion);
    setCity('');
    setShowSuggestions(false);
  };

  const handleFocus = () => {
    window.clearTimeout(hideTimerRef.current);
    setShowSuggestions(true);
  };

  const handleBlur = () => {
    hideTimerRef.current = window.setTimeout(() => setShowSuggestions(false), 150);
  };

  return (
    <div className="w-full max-w-full mx-auto px-0 sm:px-0">
      <form
        onSubmit={handleSubmit}
        className={`flex items-center gap-3 rounded-2xl bg-slate-100 px-4 py-4 shadow-sm sm:rounded-full sm:py-3 ${isSearchPage ? 'text-slate-950' : 'text-slate-900'}`}
      >
        <Search size={20} className="text-slate-500 flex-shrink-0" />

        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder="Search city, state or country"
          className="w-full bg-transparent text-base sm:text-sm text-slate-950 placeholder:text-slate-500 focus:outline-none"
          disabled={loading}
          autoFocus={isSearchPage}
        />
      </form>

      {isSearchPage && showSuggestions && (
        <div className="mt-4 flex flex-wrap gap-2 w-full sm:grid sm:grid-cols-4 sm:gap-1">
          {suggestionList.map((suggestion, index) => {
            const lower = suggestion.toLowerCase();
            const exactMatch = normalizedQuery !== '' && lower === normalizedQuery;
            const prefixMatch = normalizedQuery !== '' && lower.startsWith(normalizedQuery);
            const isRecent = recentCities.some((recent) => recent.toLowerCase() === lower);
            const alignClass = index % 3 === 0 ? 'sm:self-start' : index % 3 === 1 ? 'sm:self-center' : 'sm:self-end';

            return (
              <button
                key={suggestion}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleCitySuggestion(suggestion)}
                className={`rounded-full border px-3 py-2 text-xs sm:text-[10px] font-semibold tracking-tight transition whitespace-nowrap min-h-[44px] sm:min-h-auto flex items-center justify-center active:scale-95 ${
                  exactMatch
                    ? 'border-sky-900 bg-sky-200 text-slate-950'
                    : prefixMatch
                    ? 'border-sky-500 bg-sky-50 text-slate-900 hover:bg-sky-100 active:bg-sky-100'
                    : 'border-slate-300 bg-slate-200/80 text-slate-700 hover:bg-slate-300 active:bg-slate-300'
                } ${isRecent ? 'ring-1 ring-slate-300' : ''} ${alignClass}`}
              >
                {suggestion}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
