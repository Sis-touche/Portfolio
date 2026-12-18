import { configureStore } from '@reduxjs/toolkit';
import videoReducer from './slice/videoSlice';

export const store = configureStore({
  reducer: {
    video: videoReducer,
  },
});

// Types TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;