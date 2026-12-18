import { app } from './app.ts';

const port = 3001;

app.listen(port, () => {
  console.log('Я работаю');
});