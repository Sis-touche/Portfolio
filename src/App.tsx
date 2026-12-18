
import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Provider, useDispatch } from 'react-redux';

import { I18nProvider } from './i18n';
import RouterPublic from './app/Router/roouterpublic';

import { store } from './Store';
import { setVideoProjects } from './slice/videoSlice';
import type { AppDispatch } from './Store';

import data from './data/project.json';

const AppContent = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(setVideoProjects(data.video));
  }, [dispatch]);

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

export const App = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};
