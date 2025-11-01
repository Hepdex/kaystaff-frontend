import { useEffect, useState } from "react";
import axios from "axios";
import styles from "../Styles/Currencies.module.css";

export default function CurrencyList({onSelect}) {
  const [currencies, setCurrencies] = useState([]);
  const [filteredCurrencies, setFilteredCurrencies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCurrency, setSelectedCurrency] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const response = await axios.get("https://restcountries.com/v3.1/all?fields=currencies");
        const currencyMap = {};

        // Extract unique currencies across all countries
        response.data.forEach((country) => {
          const countryCurrencies = country.currencies;
          if (countryCurrencies) {
            Object.entries(countryCurrencies).forEach(([code, info]) => {
              if (!currencyMap[code]) {
                currencyMap[code] = {
                  code,
                  name: info.name,
                  symbol: info.symbol || "",
                };
              }
            });
          }
        });

        const formatted = Object.values(currencyMap).sort((a, b) =>
          a.name.localeCompare(b.name)
        );

        setCurrencies(formatted);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load currencies");
        setLoading(false);
      }
    };

    fetchCurrencies();
  }, []);

  // Filter currencies based on search
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredCurrencies([]);
    } else {
      const results = currencies.filter(
        (currency) =>
          currency.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          currency.code.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCurrencies(results);
    }
  }, [searchTerm, currencies]);

  // Select a currency
  const handleSelect = (currency) => {
    setSelectedCurrency(currency);
    setSearchTerm(`${currency.code}`);
    onSelect(`${currency.code}`);
    setFilteredCurrencies([]);
  };

  // Handle typing again
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setSelectedCurrency(null);
  };

  if (loading) return <p className={styles.loading}>Loading currencies…</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.wrapper}>

      <div className={styles.form}>
        <input
          type="text"
          placeholder="Type to search currency..."
          className={styles.input}
          value={searchTerm}
          onChange={handleInputChange}
        />
      </div>

      {/* Show list only when typing */}
      {filteredCurrencies.length > 0 && !selectedCurrency && (
        <div className={styles.list}>
          {filteredCurrencies.map((currency) => (
            <div
              key={currency.code}
              className={styles.item}
              onClick={() => handleSelect(currency)}
            >
           
              <span className={styles.code}>{currency.code}</span>
            </div>
          ))}
        </div>
      )}

      {searchTerm && filteredCurrencies.length === 0 && !selectedCurrency && (
        <p className={styles.noResults}>No currencies found.</p>
      )}
    </div>
  );
}
