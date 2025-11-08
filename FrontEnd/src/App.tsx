import type { MenuItem } from "primereact/menuitem";
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { PanelMenu } from "./primereact-components/primeImport";
import { Avatar } from "primereact/avatar";
import { Menu } from "primereact/menu";
import { useRef } from "react";

// import MainComponent from "./MainComponent";
import UserLogin from "./UserLogin";
import ForgotPasswordPopup from "./ForgotPasswordPopup";
import UserReg from "./UserReg";
import Corporate from "./Corporate";
import Branch from "./Branch";
import Department from "./Department";
import SubDepartments from "./SubDepartment";
import Designations from "./Designation";
import BranchList from "./BranchList";
import CorporateList from "./CorporateList";
import Positions from "./Position";
import DepartmentList from "./DepartmentList";
import SubDepartmentList from "./SubDepartmentList";
import DesignationList from "./DesignationList";
import PositionList from "./PositionList";
import Corporates from "./OverallList";
import Home from "./Home";
import Employeees from "./Employees";
import EmployeesList from "./EmployeesList";
import Personals from "./Personal";
import PersonalLists from "./PersonalList";
import Accounts from "./Account";
import AccountLists from "./AccountList";
import Employees from "./OverallEmployee";


function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const userMenu = useRef<Menu>(null);

  const inAuthFlow = (
    location.pathname === '/UserLogin' ||
    location.pathname === '/UserReg' ||
    location.pathname === '/ForgotPassword' ||
    location.pathname === '/'
  );

  // ✅ Sidebar Menu
  const items: MenuItem[] = [
    {
      label: 'Master Screens',
      icon: 'pi pi-th-large',
      items: [
        { label: 'Corporate Master', command: () => navigate('/Corporate') },
        { label: 'Branch Master', command: () => navigate('/Branch') },
        { label: 'Department Master', command: () => navigate('/Department') },
        { label: 'Sub-Department Master', command: () => navigate('/SubDepartments') },
        { label: 'Designation Master', command: () => navigate('/Designation') },
        { label: 'Position Master', command: () => navigate('/Position') },
      ]
    },
    {
      label: 'Employee Master',
      icon: 'pi pi-users',
      items: [
        { label: 'Basic Details', command: () => navigate('/Employees') },
        { label: 'Personal Details', command: () => navigate('/Personal') },
        { label: 'Account Details', command: () => navigate('/Account') },
        { label: 'View Details', command: () => navigate('/View') },
      ]
    },
    {
      label: 'Reports',
      icon: 'pi pi-chart-bar',
      items: [
        { label: 'Company', icon: 'pi pi-list', command: () => navigate('/CorporateList') },
        { label: 'Branch', icon: 'pi pi-list', command: () => navigate('/BranchList') },
        { label: 'Department', icon: 'pi pi-list', command: () => navigate('/DepartmentList') },
        { label: 'SubDepartment', icon: 'pi pi-list', command: () => navigate('/SubDepartmentList') },
        { label: 'Designation', icon: 'pi pi-list', command: () => navigate('/DesignationList') },
        { label: 'Position', icon: 'pi pi-list', command: () => navigate('/PositionList') },
        { label: 'Employee', icon: 'pi pi-list', command: () => navigate('/EmployeesList') },
        { label: 'Personal Details', icon: 'pi pi-list', command: () => navigate('/PersonalList') },
        { label: 'Account Details', icon: 'pi pi-list', command: () => navigate('/AccountList') },
      ]
    },
    {
      label: 'Overall Reports',
      icon: 'pi pi-chart-bar',
      items: [       
        { label: 'Overall Master', icon: 'pi pi-list', command: () => navigate('/OverallCorporates') },
        { label: 'Overall Employee', icon: 'pi pi-list', command: () => navigate('/OverallEmployees') },
      ]
    }
  ];

  // ✅ Dropdown menu for "Hi, Admin"
  const userMenuItems: MenuItem[] = [
    {
      label: 'Hi, Admin',   // This will show as a header
      disabled: false        // Makes it unclickable
    },

    {
      label: 'Password Reset',
      icon: 'pi pi-key',
      command: () => navigate('/ForgotPassword')
    },
    {
      label: 'Logout',
      icon: 'pi pi-sign-out',
      command: () => navigate('/UserLogin')
    }
  ];


  return (
    <div>
      {!inAuthFlow && (
        <>
          {/* 🔹 Navbar */}
          <nav className="navbar">
            <h1 className="navbar-title">Human Resource Management System</h1>

            <div className="nav-links">
              {/* Left Section */}
              <div className="nav-right">
                <Link to="/Home" title="Home" className="nav-icon">
                  <i className="pi pi-home"></i>
                </Link>
              </div>

              {/* Right Section */}
              <div className="nav-left">
                <div className="nav-user" onClick={(e) => userMenu.current?.toggle(e)}>
                  <Avatar label="A" shape="circle" className="nav-avatar" />

                  <i className="pi pi-angle-down"></i>
                </div>
                <Menu model={userMenuItems} popup ref={userMenu} />
              </div>
            </div>
          </nav>


          {/* 🔹 Sidebar */}
          <aside className="sidebar">
            <PanelMenu model={items} className="w-full md:w-20rem" multiple />
          </aside>
        </>
      )}

      {/* 🔹 Main Content */}
      <div className='app-container'>
        <main className="content">
          <Routes>
            <Route path="/" element={<Navigate to="/UserLogin" replace />} />
            <Route path="/UserLogin" element={<UserLogin />} />
            <Route path="/ForgotPassword" element={<ForgotPasswordPopup onClose={() => { }} />} />
            <Route path="/UserReg" element={<UserReg />} />
            <Route path="/Home" element={<Home />} />
            <Route path="/Corporate" element={<Corporate />} />
            <Route path="/Branch" element={<Branch />} />
            <Route path="/Department" element={<Department />} />
            <Route path="/SubDepartments" element={<SubDepartments />} />
            <Route path="/Designation" element={<Designations />} />
            <Route path="/Position" element={<Positions />} />
            <Route path="/Employees" element={<Employeees />} />
            <Route path="/Personal" element={<Personals />} />
            <Route path="/Account" element={<Accounts />} />
            <Route path="/BranchList" element={<BranchList />} />
            <Route path="/CorporateList" element={<CorporateList />} />
            <Route path="/DepartmentList" element={<DepartmentList />} />
            <Route path="/SubDepartmentList" element={<SubDepartmentList />} />
            <Route path="/DesignationList" element={<DesignationList />} />
            <Route path="/PositionList" element={<PositionList />} />
            <Route path="/EmployeesList" element={<EmployeesList />} />
            <Route path="/PersonalList" element={<PersonalLists />} />
            <Route path="/AccountList" element={<AccountLists />} />
            <Route path="/OverallCorporates" element={<Corporates />} />
            <Route path="/OverallEmployees" element={<Employees />} />
            <Route path="*" element={<Navigate to="/Home" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
