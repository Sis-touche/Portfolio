import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { I18nProvider } from './i18n';
import RouterPublic from './app/Router/roouterpublic';

export const App = () => {
  return (
    <I18nProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/*" element={<RouterPublic />} />
        </Routes>
      </BrowserRouter>
    </I18nProvider>
  );
};
