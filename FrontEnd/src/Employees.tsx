import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { Button, Calendar, Dropdown, InputText, RadioButton, Toast } from './primereact-components/primeImport';
import type { DropdownChangeEvent, RadioButtonChangeEvent } from './primereact-components/primeTypes';
import { useNavigate } from 'react-router-dom';


interface Corporate {
  CorId: number; // assuming your backend provides an ID
  CorName: string;
}

interface Branch {

  BranchId: number;
  CorId: number;
  Location: string;
}

interface Department {
  DeptId: number;
  CorId: number;
  BranchId: number;
  DeptName: string;
}

interface SubDepartment {
  SubdepId: number;
  CorId: number;
  BranchId: number;
  DeptId: number;
  SubdepName: string;

}

interface Designation {
  DesId: number;
  CorId: number;
  BranchId: number;
  DeptId: number;
  SubdepId: number;
  DesName: string;
}

interface Position {
  PosId: number;
  DesId: number;
  CorId: number;
  BranchId: number;
  DeptId: number;
  SubdepId: number;
  PosName: string;

}

interface Employees {
  PosId: number;
  DesId: number;
  CorId: number;
  BranchId: number;
  DeptId: number;
  SubdepId: number;
  EmpCode: string;
  FirstName: string;
  LastName: string;
  FatherName: string;
  Gender: string;
  DOB: string;
  Age: string;
  MaritalStatus: string;
  EmpMobNo: string;
  OfficialEmail: string;
  DateJoining: string;
  BloodGroup: string;


}

const Employeees = () => {
  const [corporates, setCorporates] = useState<Corporate[]>([]);
  const [selectedCorporate, setSelectedCorporate] = useState<Corporate | null>(null);

  const [branches, setBranches] = useState<Branch[]>([]);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);

  const [departments, setDepartments] = useState<Department[]>([]);
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);

  const [subdepartments, setSubdepartments] = useState<SubDepartment[]>([]);
  const [selectedSubdepartment, setSelectedSubdepartment] = useState<SubDepartment | null>(null);

  const [designations, setDesignations] = useState<Designation[]>([]);
  const [selectedDesignation, setSelectedDesignation] = useState<Designation | null>(null);

  const [positions, setPositions] = useState<Position[]>([]);
  const [selectedposition, setSelectedposition] = useState<Position | null>(null);
  const [EmpCode, setEmpCode] = useState<string>('');
  const [FirstName, setFirstName] = useState<string>('');
  const [LastName, setLastName] = useState<string>('');
  const [FatherName, setFatherName] = useState<string>('');
  const [Gender, setGender] = useState<string>('');
  const [DOB, setDOB] = useState<Date | null>(null);
  const [Age, setAge] = useState<string>('');
  const [MaritalStatus, setMaritalStatus] = useState<string>('');
  const [EmpMobNo, setEmpMobNo] = useState<string>('');
  const [OfficialEmail, setOfficialEmail] = useState<string>('');
  const [DateJoining, setDateJoining] = useState<Date | null>(null);
  const [BloodGroup, setBloodGroup] = useState<string>('');
  // const [PosStatus, setPosStatus] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [showPopup, setShowPopup] = useState<boolean>(false);

  const navigate = useNavigate();
  const toast = useRef<Toast>(null);

  useEffect(() => {
    const generateEmpCode = () => {
      // Example: 'EMP' + 6-digit random number
      const code = 'Emp' + Math.floor(100000 + Math.random() * 900000);
      return code;
    };
    setEmpCode(generateEmpCode());
  }, []);

  // 🔹 Fetch Corporate Names from backend when component loads
  useEffect(() => {
    const fetchCorporates = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5130/Corporate_GetAll",
          { CorId: 0 }, // this is the request body
          { headers: { "Content-Type": "application/json" } } // optional config
        );
        setCorporates(res.data?.Data?.V_CorporateView || []);
      } catch (error) {
        console.error("Error fetching corporates:", error);
        toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to load corporates', life: 3000 });
      }
    };

    fetchCorporates();
  }, []);

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5130/Branch_GetAll",
          { BranchId: 0 }, // this is the request body
          { headers: { "Content-Type": "application/json" } } // optional config
        );
        setBranches(res.data?.Data?.V_BranchView || []);
      } catch (error) {
        console.error("Error fetching corporates:", error);
        toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to load Branches', life: 3000 });
      }
    };

    fetchBranches();
  }, []);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5130/Department_GetAll",
          { Dept_Id: 0 }, // this is the request body
          { headers: { "Content-Type": "application/json" } } // optional config
        );
        setDepartments(res.data?.Data?.V_DepartmentView || []);
      } catch (error) {
        console.error("Error fetching Departments:", error);
        toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to load Departments', life: 3000 });
      }
    };

    fetchDepartments();
  }, []);

  useEffect(() => {
    const fetchSubDepartments = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5130/SubDepartment_GetAll",
          { Subdept_Id: 0 }, // this is the request body
          { headers: { "Content-Type": "application/json" } } // optional config
        );
        setSubdepartments(res.data?.Data?.V_SubDepartmentView || []);
      } catch (error) {
        console.error("Error fetching Sub-Departments:", error);
        toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to load Sub-Departments', life: 3000 });
      }
    };

    fetchSubDepartments();
  }, []);

  useEffect(() => {
    const fetchDesignations = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5130/Designation_GetAll",
          { Des_Id: 0 }, // this is the request body
          { headers: { "Content-Type": "application/json" } } // optional config
        );
        setDesignations(res.data?.Data?.V_DesignationView || []);
      } catch (error) {
        console.error("Error fetching Designation:", error);
        toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to load Designation', life: 3000 });
      }
    };

    fetchDesignations();
  }, []);

  useEffect(() => {
    const fetchPositions = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5130/Position_GetAll",
          { Pos_Id: 0 }, // this is the request body
          { headers: { "Content-Type": "application/json" } } // optional config
        );
        setPositions(res.data?.Data?.V_PositionView || []);
      } catch (error) {
        console.error("Error fetching Position:", error);
        toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to load Position', life: 3000 });
      }
    };

    fetchPositions();
  }, []);

  // 🔹 Insert new Department
  const handleInsert = async () => {
    if (!selectedCorporate || !selectedBranch || !selectedDepartment || !selectedSubdepartment || !selectedDesignation || !selectedposition) {
      toast.current?.show({ severity: 'warn', summary: 'Validation', detail: 'Please select the DropDown Details', life: 3000 });
      return;
    }

    if (!FirstName.trim() || !LastName.trim() || !FatherName.trim() || !Gender.trim() || !EmpMobNo.trim() || !OfficialEmail.trim()) {
      toast.current?.show({
        severity: 'error',
        summary: 'Validation Error',
        detail: 'Please Fill required!',
        life: 3000,
      });
      return;
    }

    setLoading(true);
    try {


      const payload: Employees = {
        CorId: selectedCorporate.CorId,
        BranchId: selectedBranch.BranchId,
        DeptId: selectedDepartment.DeptId,
        SubdepId: selectedSubdepartment.SubdepId,
        DesId: selectedDesignation.DesId,
        PosId: selectedposition.PosId,
        EmpCode: EmpCode,
        FirstName: FirstName,
        LastName: LastName,
        FatherName: FatherName,
        Gender: Gender,
        DOB: DOB ? DOB.toISOString().split('T')[0] : '',
        Age: Age,
        MaritalStatus: MaritalStatus,
        EmpMobNo: EmpMobNo,
        OfficialEmail: OfficialEmail,
        DateJoining: DateJoining ? DateJoining.toISOString().split('T')[0] : '',
        BloodGroup: BloodGroup

      };

      console.log("Payload before sending:", payload);
      const response = await axios.post("http://localhost:5130/Employees_Insert", payload);
      console.log("Insert Response:", response.data);

      toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Employee Details inserted successfully', life: 3000 });

      setSelectedCorporate(null);
      setSelectedBranch(null);
      setSelectedDepartment(null);
      setSelectedSubdepartment(null);
      setSelectedDesignation(null);
      setSelectedposition(null);
      setEmpCode('');
      setFirstName('');
      setLastName('');
      setFatherName('');

      setGender('');
      setDOB(null);
      setAge('');
      setMaritalStatus('');
      setEmpMobNo('');
      setOfficialEmail('');
      setBloodGroup('');
      setDateJoining(null);
    } catch (error) {
      console.error(error);
      toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to insert Employee Details', life: 3000 });
    } finally {
      setLoading(false);
    }
  };
  const calculateAge = (birthDate: Date): number => {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();

    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    return age;
  };

  return (
    <>
      <Toast ref={toast} />

      <h2>Employee Basic Details</h2>
      <div className="container">
        <div className="form-container">
          <div className="form-row">
            <label className="form-label">Corporate Name*</label>
            <Dropdown
              value={selectedCorporate}
              onChange={(e: DropdownChangeEvent) => setSelectedCorporate(e.value)}
              options={corporates}
              optionLabel="CorName"
              placeholder="Select Corporate"
              className="w-full md:w-14rem"
            />
          </div>



          <div className="form-row">
            <label className="form-label">Branch Location*</label>
            <Dropdown
              value={selectedBranch}
              onChange={(e: DropdownChangeEvent) => setSelectedBranch(e.value)}
              options={branches.filter(
                (b) => !selectedCorporate || b.CorId === selectedCorporate.CorId
              )}
              optionLabel="Location"
              placeholder="Select Branch"
              className="w-full md:w-14rem" disabled={!selectedCorporate}
            />
          </div>




          <div className="form-row">
            <label className="form-label">Department*</label>
            <Dropdown
              value={selectedDepartment}
              onChange={(e: DropdownChangeEvent) => setSelectedDepartment(e.value)}
              options={departments.filter(
                (c) => !selectedBranch || c.BranchId === selectedBranch.BranchId
              )}
              optionLabel="DeptName"
              placeholder="Select Department"
              className="w-full md:w-14rem" disabled={!selectedBranch}
            />
          </div>



          <div className="form-row">
            <label className="form-label">Sub-Department*</label>
            <Dropdown
              value={selectedSubdepartment}
              onChange={(e: DropdownChangeEvent) => setSelectedSubdepartment(e.value)}
              options={subdepartments.filter(
                (d) => !selectedDepartment || d.DeptId === selectedDepartment.DeptId
              )}
              optionLabel="SubdepName"
              placeholder="Select Sub-Department"
              className="w-full md:w-14rem" disabled={!selectedDepartment}
            />
          </div>




          <div className="form-row">
            <label className="form-label">Designation*</label>
            <Dropdown
              value={selectedDesignation}
              onChange={(e: DropdownChangeEvent) => setSelectedDesignation(e.value)}
              options={designations.filter(
                (e) => !selectedDesignation || e.DesId === selectedDesignation.DesId
              )}
              optionLabel="DesName"
              placeholder="Select Designation"
              className="w-full md:w-14rem" disabled={!selectedSubdepartment}
            />
          </div>



          <div className="form-row">
            <label className="form-label">Position*</label>
            <Dropdown
              value={selectedposition}
              onChange={(e: DropdownChangeEvent) => setSelectedposition(e.value)}
              options={positions.filter(
                (f) => !selectedposition || f.PosId === selectedposition.PosId
              )}
              optionLabel="PosName"
              placeholder="Select Position"
              className="w-full md:w-14rem" disabled={!selectedDesignation}
            />
          </div>



          <div className="form-row">
            <label className="form-label">Employee Code</label>
            <InputText placeholder="Employee Code" value={EmpCode} onChange={(e) => setEmpCode(e.target.value)} readOnly disabled={!selectedposition} />
          </div>
          <div className="form-row">
            <label className="form-label">First Name*</label>
            <InputText placeholder="FirstName" value={FirstName} onChange={(e) => setFirstName(e.target.value)} disabled={!selectedposition} />
          </div>

          <div className="form-row">
            <label className="form-label">Last Name*</label>
            <InputText placeholder="LastName" value={LastName} onChange={(e) => setLastName(e.target.value)} disabled={!selectedposition} />
          </div>

          <div className="form-row">
            <label className="form-label">Father Name*</label>
            <InputText placeholder="FatherName" value={FatherName} onChange={(e) => setFatherName(e.target.value)} disabled={!selectedposition} />
          </div>



          <div className="form-row">
            <label className="form-label">Gender*</label>
            <div className="radio">
              <RadioButton
                inputId="gender1"
                name="Gender"
                value={"Male"}
                onChange={(e: RadioButtonChangeEvent) => setGender(e.value)}
                checked={Gender === "Male"} disabled={!selectedposition}
              />
              <label htmlFor="gender1" className="form-label">Male</label>

              <RadioButton
                inputId="gender2"
                name="Gender"
                value={"Female"}
                onChange={(e: RadioButtonChangeEvent) => setGender(e.value)}
                checked={Gender === "Female"} disabled={!selectedposition}
              />
              <label htmlFor="gender2" className="form-label">Female</label>

              <RadioButton
                inputId="gender3"
                name="Gender"
                value={"Other"}
                onChange={(e: RadioButtonChangeEvent) => setGender(e.value)}
                checked={Gender === "Other"} disabled={!selectedposition}
              />

              <label htmlFor="gender3" className="form-label">Other</label>
            </div>
          </div>

          <div className="form-row">
            <label className="form-label">Date of Birth</label>

            <Calendar
              value={DOB}
              onChange={(e) => {
                const selectedDate = e.value as Date | null;
                setDOB(selectedDate);
                if (selectedDate) {
                  setAge(calculateAge(selectedDate).toString());
                } else {
                  setAge('');
                }
              }}

              dateFormat="dd-mm-yy" disabled={!selectedposition}
            />
          </div>

          <div className="form-row">
            <label className="form-label">Age</label>
            <InputText value={Age} readOnly disabled={!selectedposition} />
          </div>

          <div className="form-row">
            <label className="form-label">Marital Status*</label>
            <div className="radio">

              <RadioButton
                inputId="Marstatus1"
                name="MaritalStatus"
                value={"Single"}
                onChange={(e: RadioButtonChangeEvent) => setMaritalStatus(e.value)}
                checked={MaritalStatus === "Single"} disabled={!selectedposition}
              />
              <label htmlFor="Marstatus2" className="form-label">Single</label>
              <RadioButton
                inputId="Marstatus1"
                name="MaritalStatus"
                value={"Married"}
                onChange={(e: RadioButtonChangeEvent) => setMaritalStatus(e.value)}
                checked={MaritalStatus === "Married"} disabled={!selectedposition}
              />
              <label htmlFor="Marstatus1" className="form-label">Married</label>


            </div>
          </div>

          <div className="form-row">
            <label className="form-label">Mobile Number*</label>
            <InputText placeholder="Mobile Number" value={EmpMobNo} onChange={(e) => setEmpMobNo(e.target.value)} disabled={!selectedposition} />
          </div>

          <div className="form-row">
            <label className="form-label">Official Email-Id*</label>
            <InputText placeholder="Email-Id" value={OfficialEmail} onChange={(e) => setOfficialEmail(e.target.value)} disabled={!selectedposition} />
          </div>
          <div className="form-row">
            <label className="form-label">Date of Joining</label>
            <Calendar
              value={DateJoining}
              onChange={(e) => {
                const selectedDate = e.value as Date | null;
                setDateJoining(selectedDate);

              }}

              dateFormat="dd-mm-yy" disabled={!selectedposition}
            />
          </div>

          <div className="form-row">
            <label className="form-label">Blood Group</label>
            <InputText placeholder="BloodGroup" value={BloodGroup} onChange={(e) => setBloodGroup(e.target.value)} disabled={!selectedposition} />
          </div>






        </div>

        <div className="button-container" style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
          <Toast ref={toast} />
          <Button label={loading ? "Inserting..." : "Insert Employee"} onClick={handleInsert} disabled={loading} />

          <Button
            label="Lists"
            icon="pi pi-list"
            className="p-button-secondary"
            onClick={() => navigate("/EmployeesList")}
          />

          <Button
            label="Corporate Entry"
            className="p-button-secondary"
            onClick={() => navigate("/Corporate")}
          />
        </div>


      </div>
    </>
  );
};

export default Employeees;
