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
  CorId: number;
  BranchId: number;
  DeptId: number;
  SubdepName: string;
  SubdepCode: string;
  Description: string;
  SubdepStatus: boolean;
}

const SubDepartments = () => {
  const [corporates, setCorporates] = useState<Corporate[]>([]);
  const [selectedCorporate, setSelectedCorporate] = useState<Corporate | null>(null);

  const [branches, setBranches] = useState<Branch[]>([]);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);

  const [departments, setDepartments] = useState<Department[]>([]);
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);

  const [SubdepName, setSubdepName] = useState<string>('');
  const [SubdepCode, setSubdepCode] = useState<string>('');
  const [Description, setDescription] = useState<string>('');

  const [Subdepstatus, setSubdepStatus] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);

  const navigate = useNavigate();
  const toast = useRef<Toast>(null);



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

  // 🔹 Insert new Department
  const handleInsert = async () => {
    if (!selectedCorporate || !selectedBranch || !selectedDepartment) {
      toast.current?.show({ severity: 'warn', summary: 'Validation', detail: 'Please select a Corporate or Branch or Department', life: 3000 });
      return;
    }

    if (!SubdepName.trim() || !SubdepCode.trim()) {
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


      const payload: SubDepartment = {
        CorId: selectedCorporate.CorId,
        BranchId: selectedBranch.BranchId,
        DeptId: selectedDepartment.DeptId,
        SubdepName: SubdepName,
        SubdepCode: SubdepCode,
        Description: Description,
        SubdepStatus: Subdepstatus
      };

      console.log("Payload before sending:", payload);
      const response = await axios.post("http://localhost:5130/SubDepartment_Insert", payload);
      console.log("Insert Response:", response.data);

      toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Sub-Department inserted successfully', life: 3000 });

      setSelectedCorporate(null);
      setSelectedBranch(null);
      setSelectedDepartment(null);
      setSubdepName('');
      setSubdepCode('');
      setDescription('');
      setSubdepStatus(true);
    } catch (err) {
      console.error(err);
      toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to insert Sub-Department', life: 3000 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Toast ref={toast} />
      <h2>Sub-Department Master</h2>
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
              className="w-full md:w-14rem"
              disabled={!selectedCorporate}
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
              className="w-full md:w-14rem"
              disabled={!selectedBranch}
            />
          </div>



          <Toast ref={toast} />

          <div className="form-row">
            <label className="form-label">Sub-Department Code*</label>
            <InputText placeholder="Code" value={SubdepCode} onChange={(e) => setSubdepCode(e.target.value)} disabled={!selectedDepartment} />
          </div>

          <div className="form-row">
            <label className="form-label">Sub-Department Name*</label>
            <InputText placeholder="Name" value={SubdepName} onChange={(e) => setSubdepName(e.target.value)} disabled={!selectedDepartment} />
          </div>



          <div className="form-row">
            <label className="form-label">Description</label>
            <InputText placeholder="Description" value={Description} onChange={(e) => setDescription(e.target.value)} disabled={!selectedDepartment} />
          </div>

          <div className="form-row">
            <label className="form-label">Status</label>
            <div className="radio">
              <RadioButton
                inputId="active"
                name="Status"
                value={true}
                onChange={(e: RadioButtonChangeEvent) => setSubdepStatus(e.value)}
                checked={Subdepstatus === true} disabled={!selectedDepartment}
              />
              <label htmlFor="active" className="form-label">Active</label>

              <RadioButton
                inputId="inactive"
                name="Status"
                value={false}
                onChange={(e: RadioButtonChangeEvent) => setSubdepStatus(e.value)}
                checked={Subdepstatus === false} disabled={!selectedDepartment}
              />
              <label htmlFor="inactive" className="form-label">Inactive</label>
            </div>
          </div>




        </div>

        <div className="button-container" style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
          <Toast ref={toast} />
          <Button label={loading ? "Inserting..." : "Insert Sub-Department"} onClick={handleInsert} disabled={loading} />

          <Button
            label="Lists"
            icon="pi pi-list"
            className="p-button-secondary"
            onClick={() => navigate("/SubDepartmentList")}
          />

          <Button
            label="Designation Entry"
            className="p-button-secondary"
            onClick={() => navigate("/Designation")}
          />
        </div>


      </div>
    </>
  );
};

export default SubDepartments;
