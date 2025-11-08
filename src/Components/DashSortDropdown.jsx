import styles from "../Styles/DashSortDropdown.module.css";
import CountryInput from "./CountryInput";

const DashSortDropdown = ({open, country, department, setCountry, setDepartment, handleSearchByCountry}) => {

  const departments = ["Graphics & Web Design", "Healthcare",  "Engineering", "Operations", "Media & Marketing", "HR & Recruitment", "Finance", "Legal"];

  return (
    <div className={styles.dropdownContainer}>

      {open && (
        <form className={styles.dropdownMenu} onSubmit={handleSearchByCountry}>
          <div className={styles.field}>
            <label>Select Country</label>
            <CountryInput onSelect={setCountry} />
          </div>

          <div className={styles.field}>
            <label>Select Department</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="">Choose Department</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>


          <div className={styles.btn}>
            <button className={styles.btnReset} type="button">Reset</button>
            <button className={styles.btnApply}>Apply</button>
            </div>
        </form>
      )}
    </div>
  );
};

export default DashSortDropdown;
