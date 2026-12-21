import { createApp } from './app';
import { config } from './config';

export { createApp } from './app';
export { config } from './config';

const app = createApp();

const PORT = config.port;

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Petclinic backend listening on port ${PORT}`);
});

export default app;
