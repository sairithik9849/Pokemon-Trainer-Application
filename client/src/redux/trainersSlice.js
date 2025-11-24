import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  trainers: [],
  selectedTrainerId: null,
  nextId: 1,
};

const trainersSlice = createSlice({
  name: 'trainers',
  initialState,
  reducers: {
    addTrainer: (state, action) => {
      const newTrainer = {
        id: state.nextId,
        name: action.payload.name,
        team: [],
      };
      state.trainers.push(newTrainer);
      
      // Auto-select first trainer if none selected
      if (!state.selectedTrainerId) {
        state.selectedTrainerId = newTrainer.id;
      }
      
      state.nextId += 1;
    },
    
    deleteTrainer: (state, action) => {
      const trainerId = action.payload;
      
      // Prevent deleting selected trainer
      if (trainerId === state.selectedTrainerId) {
        return;
      }
      
      state.trainers = state.trainers.filter(trainer => trainer.id !== trainerId);
    },
    
    selectTrainer: (state, action) => {
      state.selectedTrainerId = action.payload;
    },
    
    catchPokemon: (state, action) => {
      const { pokemon } = action.payload;
      const trainer = state.trainers.find(t => t.id === state.selectedTrainerId);
      
      if (trainer && trainer.team.length < 6) {
        // Check if pokemon already in team
        const alreadyCaught = trainer.team.some(p => p.id === pokemon.id);
        if (!alreadyCaught) {
          trainer.team.push(pokemon);
        }
      }
    },
    
    releasePokemon: (state, action) => {
      const { pokemonId } = action.payload;
      const trainer = state.trainers.find(t => t.id === state.selectedTrainerId);
      
      if (trainer) {
        trainer.team = trainer.team.filter(p => p.id !== pokemonId);
      }
    },
  },
});

export const {
  addTrainer,
  deleteTrainer,
  selectTrainer,
  catchPokemon,
  releasePokemon,
} = trainersSlice.actions;

// Selectors
export const selectAllTrainers = (state) => state.trainers.trainers;
export const selectSelectedTrainerId = (state) => state.trainers.selectedTrainerId;
export const selectSelectedTrainer = (state) => {
  const trainerId = state.trainers.selectedTrainerId;
  return state.trainers.trainers.find(t => t.id === trainerId);
};

export default trainersSlice.reducer;