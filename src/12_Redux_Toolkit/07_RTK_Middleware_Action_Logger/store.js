import { configureStore } from '@reduxjs/toolkit';
import { createActionLogger } from './loggerMiddleware';
import tasksReducer from './tasksSlice';

export function createLoggerStore() {
  const logger = createActionLogger();

  const store = configureStore({
    reducer: {
      tasks: tasksReducer,
    },
    // Append custom middleware after RTK's default middleware array
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger.middleware),
  });

  return { store, logger };
}
