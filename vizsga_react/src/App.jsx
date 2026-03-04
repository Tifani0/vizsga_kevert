import { createBrowserRouter, RouterProvider, Navigate } from "react-router";
import { AuthProvider } from "./contexts/AuthContext";
import Layout from "./components/Layout";
import authMiddleware from "./middleware/authMiddleware";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import Services from "./pages/Services";
import Hairservices from "./pages/Hairservices";
import ServicesBeauty from "./pages/Beautyservices";
import ServicesNail from "./pages/Nailservices";
import "bootstrap/dist/css/bootstrap.min.css";


// Router konfiguráció objektum-alapú route definíciókkal
const router = createBrowserRouter([
  // Nyilvános route-ok (Layout nélkül)
  // Az átirányítás a komponensekben van kezelve (useEffect)
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },

  // Védett route-ok (Layout-tal)
  {
    path: "/",
    element: <Layout />,
    middleware: [authMiddleware], // MINDEN child route védett lesz!
    children: [
      {
        index: true, // Főoldal átirányítás dashboard-ra
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "szolgáltatások",
        element: <Services />,
      },
      {
        path: "/fodraszok",
        element: <Hairservices />,
      },
      {
        path: "/kozmetikusok",
        element: <ServicesBeauty />,
      },
      {
        path: "/mukormosok",
        element: <ServicesNail />,
      },
    ],
  },

  // 404 - Not Found
  {
    path: "*",
    element: (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>404 - Az oldal nem található</h1>
        <a href="/login">Vissza a főoldalra</a>
      </div>
    ),
  },
]);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;