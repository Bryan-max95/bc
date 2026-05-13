'use client';

import * as React from 'react';

type Language = 'es' | 'en' | 'fr' | 'pt';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  languages: { id: Language; name: string; flag: string }[];
}

const LanguageContext = React.createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = React.useState<Language>('es');

  const languages: { id: Language; name: string; flag: string }[] = [
    { id: 'es', name: 'Español (HN)', flag: 'HN' },
    { id: 'en', name: 'English', flag: 'US' },
    { id: 'fr', name: 'Français', flag: 'FR' },
    { id: 'pt', name: 'Português', flag: 'BR' },
  ];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, languages }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = React.useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
