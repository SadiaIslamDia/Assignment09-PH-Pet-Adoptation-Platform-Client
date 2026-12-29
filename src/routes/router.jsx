import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import PrivateRoute from './PrivateRoute';
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../pages/NotFound';
import Home from '../pages/Home';
import AllPets from '../pages/AllPets';
import PetDetails from '../pages/PetDetails';
import MyRequests from '../pages/dashboard/MyRequests';
import AddPet from '../pages/dashboard/AddPet';
import MyListings from '../pages/dashboard/MyListings';
import Wishlist from '../pages/dashboard/Wishlist';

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
      { index: true, element: <Navigate to="/dashboard/my-listings" replace /> },
      { path: 'my-requests', element: <MyRequests /> },
      { path: 'add-pet', element: <AddPet /> },
      { path: 'my-listings', element: <MyListings /> },
      { path: 'wishlist', element: <Wishlist /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

export default router;
