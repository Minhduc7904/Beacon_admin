import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { MessageToast } from '@/features/notify-toast/components/MessageToast';
import { router } from '@/routes';
import { store } from '@/store/store';

export function App() {
  return (
    <Provider store={store}>
      <MessageToast>
        <RouterProvider router={router} />
      </MessageToast>
    </Provider>
  );
}
