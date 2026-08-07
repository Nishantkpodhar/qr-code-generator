import { configureStore } from '@reduxjs/toolkit'
import qrReducer from '../qrSlice'
import themeReducer from '../themeSlice'
import historyReducer from '../historySlice'

/** Global Redux store shared across the microfrontend host. */
export const store = configureStore({
  reducer: {
    qr: qrReducer,
    theme: themeReducer,
    history: historyReducer,
  },
})