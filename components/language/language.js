import { useTranslation } from 'react-i18next';

export default function Language() {
  const { i18n } = useTranslation('common');
  
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div>
      <div style={{display: "flex", gap: "20px"}}>
        <button onClick={() => changeLanguage('uz')}>UZ</button>
        <button onClick={() => changeLanguage('ru')}>RU</button>
        <button onClick={() => changeLanguage('en')}>EN</button>
      </div>
    </div>
  );
}