import { useEffect, useState } from "react";
import axios from "axios";
import styles from "../Styles/Countries.module.css";
import ct from "countries-and-timezones";
import {newCountries} from "../utilities/newCountries";


export default function CountryList({onSelect}) {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [timezones, setTimezones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get(
          "https://restcountries.com/v3.1/all?fields=name,flags,timezones"
        );

        const formatted = response.data.map((c) => ({
          name: c.name.common,
          timezones: c.timezones,
          flag: c.flags?.svg || c.flags?.png,
        }))
  
        setCountries(formatted);
        
      } catch (err) {
        setError("Failed to load countries");
      } finally {
        setLoading(false);
      }
    };
    fetchCountries();
  }, []);

  // Filter countries when typing
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredCountries([]); // ✅ hide list when no search term
    } else {
      const results = countries.filter((country) =>
        country.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCountries(results);
    }
  }, [searchTerm, countries]);

let ar2 = [];
 
newCountries.map((item, index) => {
  ar2.push(item);
});


const getTimezones = (countryCode) => {
  // countryCode must be ISO alpha-2, e.g. "NG" for Nigeria, "US" for United States
  if (!countryCode) return [];

  const country = ct.getCountry(countryCode);
  if (!country || !country.timezones) return [];

  const timezones = country.timezones.map((tzID) => {
    const tz = ct.getTimezone(tzID);

    // tz.utcOffset is offset in minutes from UTC (can be negative)
    const offsetMinutes = tz.utcOffset;

    // convert to sign, hours, minutes
    const sign = offsetMinutes >= 0 ? "+" : "-";
    const absOffset = Math.abs(offsetMinutes);
    const hours = Math.floor(absOffset / 60)
      .toString()
      .padStart(2, "0");
    const minutes = (absOffset % 60).toString().padStart(2, "0");

    const gmt = `GMT${sign}${hours}:${minutes}`;

    return {
      label: `${tzID} (${gmt})`,
      value: tzID,
    };
  });

  return timezones;
};


// console.log(getTimezones("US"))

  // Handle country click
  const handleSelect = (country) => {
    setSelectedCountry(country);
    setSearchTerm(country.name); // show selected in input
    setFilteredCountries([]); // hide list

    onSelect(country.name);


    const selected = ar2.find((c) => c.name === country.name);
   const newArr =  ar2.filter((item, index) => item.name.trim() == country.name);
   console.log(newArr);


   if(newArr.length > 0){
     setTimezones(getTimezones(newArr[0].code));

   }
   else {
      setTimezones([]);
   }
  };


  // Handle typing again
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setSelectedCountry(null); // clear selection to show list again
  };

  if (loading) return <p className={styles.loading}>Loading countries…</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.wrapper}>


      <div className={styles.form} onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          placeholder="Type to search country..."
          className={styles.input}
          value={searchTerm}
          onChange={handleInputChange}
        />
      </div>

      {/* Only show list when typing and not selected */}
      {filteredCountries.length > 0 && !selectedCountry && (
        <div className={styles.list}>
          {filteredCountries.map((country) => (
            <div
              key={country.name}
              className={styles.item}
              onClick={() => handleSelect(country)}
            >
              <img
                src={country.flag}
                alt={`${country.name} flag`}
                className={styles.flag}
                loading="lazy"
              />
              <span className={styles.name}>{country.name}</span>
            </div>
          ))}
        </div>
      )}

      {timezones.length > 0 && (
        <>
          <label className="font-medium">Time Zones:</label>
          <select className="border rounded-lg p-2" name="timeZone">
            {timezones.map((tz, idx) => (
              <option key={idx} value={tz.label}>
                {tz.label}
              </option>
            ))}
          </select>
        </>
      )}



      {searchTerm && filteredCountries.length === 0 && !selectedCountry && (
        <p className={styles.noResults}>No countries found.</p>
      )}
    </div>
  );
}
