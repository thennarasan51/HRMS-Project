import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./Home.css";
import { Button, Card } from "./primereact-components/primeImport";

export default function Home() {
  const navigate = useNavigate();
  const [activeDashboard, setActiveDashboard] = useState<"master" | "employee">("master");

  const [counts, setCounts] = useState({
    corporates: 0,
    branches: 0,
    departments: 0,
    subDepartments: 0,
    designations: 0,
    positions: 0,
    employees: 0,
    personals: 0,
    accounts: 0,
  });

  type CountKey = keyof typeof counts;

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [corporatesRes, employeesRes, personalsRes, accountsRes] = await Promise.all([
          axios.post("http://localhost:5130/Corporate_GetAll", { CorId: 0 }),
          axios.post("http://localhost:5130/Employees_GetAll", { Emp_Id: 0 }),
          axios.post("http://localhost:5130/Personal_GetAll", { Per_Id: 0 }),
          axios.post("http://localhost:5130/Account_GetAll", { Acc_Id: 0 }),
        ]);

        const corporatesData = corporatesRes.data?.Data?.V_CorporateView || [];
        const employeesData = employeesRes.data?.Data?.V_EmployeeView || [];
        const personalsData = personalsRes.data?.Data?.V_PersonalView || [];
        const accountsData = accountsRes.data?.Data?.V_AccountView || [];

        const countsObj = {
          corporates: corporatesData.length,
          branches: 0,
          departments: 0,
          subDepartments: 0,
          designations: 0,
          positions: 0,
          employees: employeesData.length,
          personals: personalsData.length,
          accounts: accountsData.length,
        };

        corporatesData.forEach((corp: any) => {
          countsObj.branches += Array.isArray(corp.Branches) ? corp.Branches.length : 0;
          countsObj.departments += Array.isArray(corp.Departments) ? corp.Departments.length : 0;
          countsObj.subDepartments += Array.isArray(corp.SubDepartments) ? corp.SubDepartments.length : 0;
          countsObj.designations += Array.isArray(corp.Designations) ? corp.Designations.length : 0;
          countsObj.positions += Array.isArray(corp.Positions) ? corp.Positions.length : 0;
        });

        setCounts(countsObj);
      } catch (error) {
        console.error("Error fetching counts:", error);
      }
    };
    fetchCounts();
  }, []);

  const masterModules: { title: string; icon: string; path: string; countKey: CountKey }[] = [
    { title: "Company", icon: "pi pi-building", path: "/CorporateList", countKey: "corporates" },
    { title: "Branch", icon: "pi pi-map-marker", path: "/BranchList", countKey: "branches" },
    { title: "Department", icon: "pi pi-sitemap", path: "/DepartmentList", countKey: "departments" },
    { title: "Sub-Department", icon: "pi pi-clone", path: "/SubDepartmentList", countKey: "subDepartments" },
    { title: "Designation", icon: "pi pi-id-card", path: "/DesignationList", countKey: "designations" },
    { title: "Position", icon: "pi pi-briefcase", path: "/PositionList", countKey: "positions" },
  ];

  const employeeModules: { title: string; icon: string; path: string; countKey: CountKey }[] = [
    { title: "Employee", icon: "pi pi-users", path: "/EmployeesList", countKey: "employees" },
    { title: "Personal Details", icon: "pi pi-user-edit", path: "/PersonalList", countKey: "personals" },
    { title: "Account Details", icon: "pi pi-credit-card", path: "/AccountList", countKey: "accounts" },
  ];

  const DashboardCards = ({ modules }: { modules: { title: string; icon: string; path: string; countKey: CountKey }[] }) => (
    <div className="dashboard-grid">
      {modules.map((mod) => (
        <Card
          key={mod.title}
          title={mod.title}
          className="dashboard-card"
          footer={
            <Button
              // label="Open"
              icon="pi pi-arrow-right"
              className="p-button-sm dashboard-btn"
              onClick={() => navigate(mod.path)}
            />
          }
        >
          <div className="card-icon">
            <i className={mod.icon}></i>
          </div>
          <p className="count-text">{counts[mod.countKey]}</p>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="dashboard-wrapper">
      <div className={`dashboard-slider ${activeDashboard}`}>
        {/* Master Dashboard */}
        <div className="dashboard-container">
          <h2 className="dashboard-title">Master Entry Dashboard</h2>
          <DashboardCards modules={masterModules} />
        </div>

        {/* Employee Dashboard */}
        <div className="dashboard-container">
          <h2 className="dashboard-title">Employee Entry Dashboard</h2>
          <DashboardCards modules={employeeModules} />
        </div>
      </div>

      {/* Toggle Button */}
      <div
        className="dashboard-toggle"
        onClick={() => setActiveDashboard((prev) => (prev === "master" ? "employee" : "master"))}
        title={activeDashboard === "master" ? "Go to Employee Dashboard" : "Go to Master Dashboard"}
      >
        <i className={`pi ${activeDashboard === "master" ? "pi-angle-right" : "pi-angle-left"}`}></i>
      </div>
    </div>
  );
}
