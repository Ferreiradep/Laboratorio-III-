import { createBrowserRouter } from 'react-router';
import { CatalogPage } from './pages/CatalogPage';
import { ComparisonPage } from './pages/ComparisonPage';
import { RootLayout } from './pages/RootLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: CatalogPage,
      },
      {
        path: 'comparacao',
        Component: ComparisonPage,
      },
    ],
  },
]);