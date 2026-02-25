// ─────────────────────────────────────────────────────────────
// store/index.js
// Simple global state management for the school app.
// Uses React Context + useReducer pattern (no Redux needed).
// ─────────────────────────────────────────────────────────────

'use client';

import { createContext, useContext, useReducer } from 'react';

// ── Initial global state ──────────────────────────────────────
const initialState = {
  currentUser:   null,        // Logged-in user object
  darkMode:      false,       // Dark mode toggle state
  notifications: [],          // Array of notification messages
  sidebarOpen:   false,       // Mobile sidebar open/close
};

// ── Action types: strings that describe what happened ─────────
export const ACTIONS = {
  SET_USER:        'SET_USER',
  TOGGLE_DARK:     'TOGGLE_DARK',
  ADD_NOTIF:       'ADD_NOTIF',
  CLEAR_NOTIFS:    'CLEAR_NOTIFS',
  TOGGLE_SIDEBAR:  'TOGGLE_SIDEBAR',
};

// ── Reducer function ──────────────────────────────────────────
// Pure function: takes old state + action, returns new state.
function reducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_USER:
      // Update the logged-in user
      return { ...state, currentUser: action.payload };

    case ACTIONS.TOGGLE_DARK:
      // Flip dark mode on/off
      return { ...state, darkMode: !state.darkMode };

    case ACTIONS.ADD_NOTIF:
      // Append a new notification message
      return { ...state, notifications: [...state.notifications, action.payload] };

    case ACTIONS.CLEAR_NOTIFS:
      // Empty the notifications array
      return { ...state, notifications: [] };

    case ACTIONS.TOGGLE_SIDEBAR:
      // Flip sidebar open/close
      return { ...state, sidebarOpen: !state.sidebarOpen };

    default:
      // Unknown action: return state unchanged
      return state;
  }
}

// ── Create the React Context ──────────────────────────────────
const StoreContext = createContext(null);

// ── StoreProvider component ───────────────────────────────────
// Wrap your app (or a section) with this to give access to state.
// Usage in layout.js: <StoreProvider><App /></StoreProvider>
export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
}

// ── useStore hook ─────────────────────────────────────────────
// Custom hook — call this in any component to read state or dispatch.
// Example: const { state, dispatch } = useStore();
export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used inside <StoreProvider>');
  }
  return context;
}
