import { createApp } from './app';
import { config } from './config';
import { createPool } from './db/connection';

export { createApp } from './app';
export { config } from './config';

const pool = createPool(config.databaseUrl);

const app = createApp({ pool });

const PORT = config.port;

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Petclinic backend listening on port ${PORT}`);
});

export default app;
