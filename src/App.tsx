import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './core/auth/AuthProvider';
import { GuestRoute, ProtectedRoute } from './core/auth/RouteGuards';
import { ConfirmProvider } from './core/confirm/ConfirmProvider';
import { I18nProvider } from './core/i18n/I18nProvider';
import { LoginPage } from './features/auth/pages/LoginPage';
import { RegisterPage } from './features/auth/pages/RegisterPage';
import { ResetPasswordPage } from './features/auth/pages/ResetPasswordPage';
import { ClientsPage } from './features/clients/pages/ClientsPage';
import { CrmPage } from './features/crm/pages/CrmPage';
import { DashboardPage } from './features/dashboard/pages/DashboardPage';
import { EmployeesPage } from './features/employees/pages/EmployeesPage';
import { InventoryPage } from './features/inventory/pages/InventoryPage';
import { InvoicingPage } from './features/invoicing/pages/InvoicingPage';
import { AppShell } from './features/layout/components/AppShell';
import { PurchasingPage } from './features/purchasing/pages/PurchasingPage';
import { SalesPage } from './features/sales/pages/SalesPage';
import { SettingsPage } from './features/settings/pages/SettingsPage';

export function App() {
  return (
    <I18nProvider>
      <AuthProvider>
        <ConfirmProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<GuestRoute />}>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
              </Route>

              <Route element={<ProtectedRoute />}>
                <Route element={<AppShell />}>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/crm" element={<CrmPage />} />
                  <Route path="/clients" element={<ClientsPage />} />
                  <Route path="/sales" element={<SalesPage />} />
                  <Route path="/purchasing" element={<PurchasingPage />} />
                  <Route path="/inventory" element={<InventoryPage />} />
                  <Route path="/invoicing" element={<InvoicingPage />} />
                  <Route path="/employees" element={<EmployeesPage />} />
                  <Route path="/settings" element={<SettingsPage />} />
                </Route>
              </Route>

              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </BrowserRouter>
        </ConfirmProvider>
      </AuthProvider>
    </I18nProvider>
  );
}

