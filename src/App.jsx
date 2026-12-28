import Departments from './data/categories.json';
import Educations from './data/educations.json';
import EducationOfferings from './data/educationOfferings.json';
import DeliveryModes from './data/deliveryModes.json';
import { buildEducationCards } from './lib/education';
import { createContext, useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import EducationCard from './components/EducationCard';

// Statik JSON olduğu için bileşen dışında 1 kez hesaplamak yeterli
const educations = buildEducationCards({
  departments: Departments,
  educations: Educations,
  educationOfferings: EducationOfferings,
  deliveryModes: DeliveryModes,
});
export const themeContext = createContext();

function App() {

  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    if(theme === 'dark'){
      document.documentElement.classList.add('dark');
    }else{
      document.documentElement.classList.remove('dark');
    }
  }, [theme])

  const [selectedValues, setSelectedValues] = useState({
    department: '',
    education: '',
    mode: '',
  });

  // 1. Bölüm değişince altındaki eğitim ve modu sıfırla
  const handleDepartmentChange = (e) => {
    setSelectedValues({
      department: e.target.value,
      education: '',
      mode: '',
    });
  };

  // 2. Eğitim değişince sadece modu sıfırla
  const handleEducationChange = (e) => {
    setSelectedValues((prev) => ({
      ...prev,
      education: e.target.value,
      mode: '',
    }));
  };

  // 3. Mod değişince sadece modu güncelle
  const handleModeChange = (e) => {
    setSelectedValues((prev) => ({
      ...prev,
      mode: e.target.value,
    }));
  };

  // useEffect'e gerek yok: seçili değerlere göre anlık türet
  const filteredEducations = selectedValues.department
    ? educations.filter((edu) => edu.department?.id === selectedValues.department)
    : [];

  const selectedEducation = educations.find(
    (edu) => edu.id === selectedValues.education
  );

  const availableModes = selectedEducation ? selectedEducation.availableModes : [];

  return (
    <themeContext.Provider value={{
      theme,
      setTheme
    }}>
      <Header />
      <h1>Acunmedya Akademi Kayıt Formu</h1>

      <div className="grid grid-cols-3 gap-4">
        {educations.map((education) => (
          <EducationCard key={education.id} name={education.name} minPrice={education.minPrice} offerings={education.offerings} />
        ))}
      </div>

      <form>
        <div className="flex flex-col gap-2 mb-5">
          <label htmlFor="department">Bölüm</label>
          <select
            name="department"
            id="department"
            value={selectedValues.department}
            onChange={handleDepartmentChange}
          >
            <option value="" disabled>SEÇİNİZ</option>
            {Departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2 mb-5">
          <label htmlFor="education">Eğitim</label>
          <select
            name="education"
            id="education"
            value={selectedValues.education}
            onChange={handleEducationChange}
            disabled={!selectedValues.department}
          >
            <option value="" disabled>SEÇİNİZ</option>
            {filteredEducations.map((edu) => (
              <option key={edu.id} value={edu.id}>
                {edu.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2 mb-5">
          <label htmlFor="mode">Katılım Tercihi</label>
          <select
            name="mode"
            id="mode"
            value={selectedValues.mode}
            onChange={handleModeChange}
            disabled={!selectedValues.education}
          >
            <option value="" disabled>SEÇİNİZ</option>
            {availableModes.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>
      </form>

      <Footer />
    </themeContext.Provider>
  );
}

export default App;