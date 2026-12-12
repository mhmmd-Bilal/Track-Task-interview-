import { configureStore } from '@reduxjs/toolkit'
import { apiSlice } from './features/services/apiSlice'

import authSlice from './features/auth/authSlice'

const store = configureStore({
    reducer: {
        auth: authSlice,
        [apiSlice.reducerPath]: apiSlice.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(apiSlice.middleware),
    devTools: true,
})

export default store