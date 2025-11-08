import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { Button, Dropdown, InputText, RadioButton, Toast } from './primereact-components/primeImport';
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
  DesId: number;
  CorId: number;
  BranchId: number;
  DeptId: number;
  SubdepId: number;
  PosCode: string;
  PosName: string;
  Description: string;
  PosStatus: Boolean;
}

const Positions = () => {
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

  const [PosName, setPosName] = useState<string>('');
  const [PosCode, setPosCode] = useState<string>('');
  const [Description, setDescription] = useState<string>('');
  const [PosStatus, setPosStatus] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [showPopup, setShowPopup] = useState<boolean>(false);

  const navigate = useNavigate();
  const toast = useRef<Toast>(null);

    useEffect(() => {
    const generatePosCode = () => {
      // Example: 'EMP' + 6-digit random number
      const code = 'Pos' + Math.floor(100000 + Math.random() * 900000);
      return code;
    };
    setPosCode(generatePosCode());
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

  // 🔹 Insert new Department
  const handleInsert = async () => {
    if (!selectedCorporate || !selectedBranch || !selectedDepartment || !selectedSubdepartment || !selectedDesignation) {
      toast.current?.show({ severity: 'warn', summary: 'Validation', detail: 'Please select the DropDown Details', life: 3000 });
      return;
    }

    if (!PosName.trim() || !PosCode.trim()) {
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


      const payload: Position = {
        CorId: selectedCorporate.CorId,
        BranchId: selectedBranch.BranchId,
        DeptId: selectedDepartment.DeptId,
        SubdepId: selectedSubdepartment.SubdepId,
        DesId: selectedDesignation.DesId,
        PosName: PosName,
        PosCode: PosCode,
        Description: Description,
        PosStatus: PosStatus
      };

      console.log("Payload before sending:", payload);
      const response = await axios.post("http://localhost:5130/Position_Insert", payload);
      console.log("Insert Response:", response.data);

      toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Position inserted successfully', life: 3000 });

      setSelectedCorporate(null);
      setSelectedBranch(null);
      setSelectedDepartment(null);
      setSelectedSubdepartment(null);
      setSelectedDesignation(null);
      setPosName('');
      setPosCode('');
      setDescription('');
      setPosStatus(true);
    } catch (error) {
      console.error(error);
      toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to insert Position', life: 3000 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Toast ref={toast} />
      <h2>Position Master</h2>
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




          <Toast ref={toast} />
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
            <label className="form-label">Position Code*</label>
            <InputText placeholder="PosCode" value={PosCode} onChange={(e) => setPosCode(e.target.value)} disabled={!selectedDesignation} readOnly />
          </div>

          <div className="form-row">
            <label className="form-label">Position Name*</label>
            <InputText placeholder="PosName" value={PosName} onChange={(e) => setPosName(e.target.value)} disabled={!selectedDesignation} />
          </div>


          <div className="form-row">
            <label className="form-label">Status</label>
            <div className="radio">
              <RadioButton
                inputId="active"
                name="PosStatus"
                value={true}
                onChange={(e: RadioButtonChangeEvent) => setPosStatus(e.value)}
                checked={PosStatus === true} disabled={!selectedDesignation}
              />
              <label htmlFor="active" className="form-label">Active</label>

              <RadioButton
                inputId="inactive"
                name="PosStatus"
                value={false}
                onChange={(e: RadioButtonChangeEvent) => setPosStatus(e.value)}
                checked={PosStatus === false} disabled={!selectedDesignation}
              />
              <label htmlFor="inactive" className="form-label">Inactive</label>
            </div>
          </div>




        </div>

        <div className="button-container" style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
          <Toast ref={toast} />
          <Button label={loading ? "Inserting..." : "Insert Position"} onClick={handleInsert} disabled={loading} />

          <Button
            label="Lists"
            icon="pi pi-list"
            className="p-button-secondary"
            onClick={() => navigate("/PositionList")}
          />

          <Button
            label="Employee Entry"
            className="p-button-secondary"
            onClick={() => navigate("/Employees")}
          />
        </div>


      </div>
    </>
  );
};

export default Positions;
