import { Outlet } from 'react-router';
import { ComparisonProvider } from '../context/ComparisonContext';

export function RootLayout() {
  return (
    <ComparisonProvider>
      <Outlet />
    </ComparisonProvider>
  );
}
