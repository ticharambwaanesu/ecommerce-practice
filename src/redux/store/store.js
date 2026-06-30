import { legacy_createStore as createStore } from 'redux';
import rootReducer from '../root-reducer';
import { loadState, saveState } from '../session-storage/session-storage';

const persistedState = loadState();

const store = createStore(rootReducer, persistedState);

store.subscribe(() => {
    saveState({
        cart: store.getState().cart
    });
});

export default store;
