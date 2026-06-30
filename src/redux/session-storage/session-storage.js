// Load state from sessionStorage
export const loadState = () => {
    try {
        const serializedState = sessionStorage.getItem('state');
        if (serializedState === null) {
            return undefined;
        }
        return JSON.parse(serializedState);
    } catch (err) {
        console.error('Error loading state from sessionStorage:', err);
        return undefined;
    }
};

// Save state to sessionStorage
export const saveState = (state) => {
    try {
        const serializedState = JSON.stringify(state);
        sessionStorage.setItem('state', serializedState);
    } catch (err) {
        console.error('Error saving state to sessionStorage:', err);
    }
};
