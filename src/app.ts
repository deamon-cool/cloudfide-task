require('dotenv').config();
import express from 'express';
import { API_ANALYZER } from './const/urls';
import { APP_PORT } from './const/config';
import { analyzerRoutes } from './controllers/analyzer/analyzerRoutes';

const app = express();

app.use(express.json());

app.use(API_ANALYZER, analyzerRoutes);

app.listen(APP_PORT, () => {
  console.log(`App is running on http://localhost:${APP_PORT}`);
});
