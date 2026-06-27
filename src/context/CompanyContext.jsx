import { createContext, useContext, useEffect, useState } from "react";

const CompanyContext = createContext();

export function CompanyProvider({ children }) {
  const [activeCompany, setActiveCompany] = useState(null);

  useEffect(() => {
    const savedCompany = localStorage.getItem("activeCompany");

    if (savedCompany) {
      setActiveCompany(JSON.parse(savedCompany));
    }
  }, []);

  function selectCompany(company) {
    setActiveCompany(company);

    localStorage.setItem(
      "activeCompany",
      JSON.stringify(company)
    );
  }

  function clearCompany() {
    setActiveCompany(null);

    localStorage.removeItem("activeCompany");
  }

  return (
    <CompanyContext.Provider
      value={{
        activeCompany,
        selectCompany,
        clearCompany,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
}

export function useCompany() {
  return useContext(CompanyContext);
}