import { BrowserRouter} from 'react-router-dom'
import { createRoot } from 'react-dom/client';
import './index.css'
import AppRouter from './router/AppRouter.jsx'
import { Provider } from 'react-redux'
import { store } from './Store/Store.jsx';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
  <BrowserRouter>
      <AppRouter />
    </BrowserRouter> 
  </Provider>
);

