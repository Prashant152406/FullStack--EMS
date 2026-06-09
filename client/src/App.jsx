import { Toaster } from "react-hot-toast";
import { Routes,  Route, Navigate } from "react-router-dom";
import LoginLanding from "./pages/LoginLanding";
import Employees from "./pages/Employees";
import Payslips from "./pages/Payslips";
import Layout from "./pages/Layout";
import Settings from "./pages/Settings";
import Dashboard from "./pages/Dashboard";
import Attendance from "./pages/Attendance";
import PrintPayslip from "./pages/PrintPayslip";
import Leave from "./pages/Leave";
import LoginForm from "./components/LoginForm";
const App = () => {
  return (
    <>
      <Toaster />
      <Routes>
        {/* Add your routes here */}  
        <Route path="/login" element={<LoginLanding />} />

        <Route path="/login/admin" element={<LoginForm role = "admin"
          title = "Admin Portal" subtitle = "Sign in to manage the employee organization "
        />} />
        
        <Route path="/login/employee" element={<LoginForm role = "employee"
          title = "Employee Portal" subtitle = "Sign in to acccess your account"
        />} />
        
        <Route element ={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/leave" element={<Leave />} />
          <Route path="/payslips" element={<Payslips />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="/print/payslips/:id" element={<PrintPayslip />} />
        <Route path="*" element={<Navigate to="/dashboard"  replace />} />
      </Routes>
    </>
  );
}

export default App;
