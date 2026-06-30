import { legacy_createStore as createStore } from 'redux';
import rootReducer from '../root-reducer';
import { loadState, saveState } from '../session-storage/session-storage';

const persistedState = loadState();

const store = createStore(rootReducer, persistedState);

// Throttle sessionStorage writes to avoid redundant serialization on rapid actions
let throttleTimer = null;
store.subscribe(() => {
    if (throttleTimer) return;
    throttleTimer = setTimeout(() => {
        saveState({
            cart: store.getState().cart
        });
        throttleTimer = null;
    }, 1000);
});

export default store;
