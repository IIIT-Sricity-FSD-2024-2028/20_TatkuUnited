import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { App as CapacitorApp } from "@capacitor/app";
import { Capacitor, type PluginListenerHandle } from "@capacitor/core";

import Landing from "./pages/general/landing/LandingPage";
import Register from "./pages/general/RegisterPage";
import Login from "./pages/general/LoginPage";

import Provider from "./pages/general/Provider";
import SuperUser from "./pages/superuser/superuser_route";
import ManagerRouter from "./pages/manager/manager_route";

import { Provider as ReduxProvider } from "react-redux";
import { store } from "./store";
import { Toaster } from "./components/ui/toast";
import NotFound from "./pages/components/notFound";
import CustomerRouter from "./pages/customer/customer_route";
import ServiceCatalog from "./pages/general/serviceCatalog";
import ServicePage from "./pages/general/servicePage";
// import ForbiddenAccess from "./pages/components/forbiddenAccess";

function App() {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let active = true;
    let backButtonListener: PluginListenerHandle | undefined;
    void CapacitorApp.addListener("backButton", ({ canGoBack }) => {
      if (canGoBack || window.history.length > 1) {
        window.history.back();
      } else {
        void CapacitorApp.exitApp();
      }
    })
      .then((listener) => {
        if (active) {
          backButtonListener = listener;
        } else {
          void listener.remove();
        }
      })
      .catch((error: unknown) => {
        console.error("Unable to register Android back-button listener", error);
      });

    return () => {
      active = false;
      void backButtonListener?.remove();
    };
  }, []);

  return (
    <ReduxProvider store={store}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />

            <Route path="/auth">
              <Route path="register" element={<Register />} />
              <Route path="login" element={<Login />} />
            </Route>

            <Route path="/services" element={<ServiceCatalog />} />
            <Route path="/services/:serviceId" element={<ServicePage />} />

            <Route path="/provider/*" element={<Provider />} />

            <Route path="/superuser/*" element={<SuperUser />} />
            <Route path="/manager/*" element={<ManagerRouter />} />
            <Route path="/customer/*" element={<CustomerRouter />} />

            {/* Backwards-compatible route redirects
            <Route path="/cart" element={<Navigate to="/customer/cart" replace />} />
            <Route path="/schedule" element={<Navigate to="/customer/schedule" replace />} />
            <Route path="/account-settings" element={<Navigate to="/customer/account-settings" replace />} />
            <Route path="/ratings-feedback" element={<Navigate to="/customer/ratings-feedback" replace />} /> */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
    </ReduxProvider>
  );
}

export default App;
