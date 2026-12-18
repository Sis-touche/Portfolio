import { createSlice, createEntityAdapter, type PayloadAction } from '@reduxjs/toolkit';

export type VideoProject = {
  id: number;
  title: string;
  thumbnail: string;
  video: string;
};

const videoAdapter = createEntityAdapter<VideoProject>();

const videoSlice = createSlice({
  name: 'video',
  initialState: videoAdapter.getInitialState(),
  reducers: {
    setVideoProjects: (state, action: PayloadAction<VideoProject[]>) => {
      videoAdapter.setAll(state, action.payload);
    },
    addVideoProject: videoAdapter.addOne,
    removeVideoProject: videoAdapter.removeOne,
  },
});

export const {
  setVideoProjects,
  addVideoProject,
  removeVideoProject,
} = videoSlice.actions;

// Sélecteurs prêts à l'emploi, à brancher sur le store
export const {
  selectAll: selectAllVideoProjects,
  selectById: selectVideoProjectById,
} = videoAdapter.getSelectors((state: { video: ReturnType<typeof videoSlice.reducer> }) => state.video);

export default videoSlice.reducer;