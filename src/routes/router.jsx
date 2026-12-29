import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import PrivateRoute from './PrivateRoute';
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../pages/NotFound';
import Home from '../pages/Home';
import AllPets from '../pages/AllPets';
import PetDetails from '../pages/PetDetails';

function Placeholder({ title }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-2xl font-bold text-stone-900 dark:text-white">{title}</h1>
      <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
        This page will be implemented in the next phase.
      </p>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'pets', element: <AllPets /> },
      {
        path: 'pets/:id',
        element: (
          <PrivateRoute>
            <PetDetails />
          </PrivateRoute>
        ),
      },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    path: '/dashboard',
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      { path: 'my-requests', element: <Placeholder title="My Requests" /> },
      { path: 'add-pet', element: <Placeholder title="Add Pet" /> },
      { path: 'my-listings', element: <Placeholder title="My Listings" /> },
      { path: 'wishlist', element: <Placeholder title="Wishlist" /> },
    ],
  },
]);

export default router;
