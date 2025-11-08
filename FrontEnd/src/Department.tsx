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
  CorId: number;
  BranchId: number;
  DeptName: string;
  DeptCode: string;
  DeptHead: string;
  DeptStatus: boolean;
}

const Department = () => {
  const [corporates, setCorporates] = useState<Corporate[]>([]);
  const [selectedCorporate, setSelectedCorporate] = useState<Corporate | null>(null);

  const [branches, setBranches] = useState<Branch[]>([]);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);

  const [Name, setName] = useState<string>('');
  const [Code, setCode] = useState<string>('');
  const [Head, setHead] = useState<string>('');
  const [status, setStatus] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);

  const navigate = useNavigate();
  const toast = useRef<Toast>(null);

    useEffect(() => {
    const generateCode = () => {
      // Example: 'EMP' + 6-digit random number
      const code = 'Dep' + Math.floor(100000 + Math.random() * 900000);
      return code;
    };
    setCode(generateCode());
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

  // 🔹 Insert new Department
  const handleInsert = async () => {
    if (!selectedCorporate || !selectedBranch) {
      toast.current?.show({ severity: 'warn', summary: 'Validation', detail: 'Please select a corporate and branch', life: 3000 });
      return;
    }

    if (!Name.trim() || !Code.trim() || !Head.trim()) {
      toast.current?.show({
        severity: 'error',
        summary: 'Validation Error',
        detail: 'All fields are required!',
        life: 3000,
      });
      return;
    }

    setLoading(true);
    try {


      const payload: Department = {
        CorId: selectedCorporate.CorId,
        BranchId: selectedBranch.BranchId,
        DeptName: Name,
        DeptCode: Code,
        DeptHead: Head,
        DeptStatus: status
      };

      console.log("Payload before sending:", payload);
      const response = await axios.post("http://localhost:5130/Department_Insert", payload);
      console.log("Insert Response:", response.data);

      toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Department inserted successfully', life: 3000 });

      setSelectedCorporate(null);
      setSelectedBranch(null);
      setName('');
      setCode('');
      setHead('');
      setStatus(true);
    } catch (err) {
      console.error(err);
      toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to insert Department', life: 3000 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Toast ref={toast} />
      <h2>Department Master</h2>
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
                <label className="form-label">Department Code*</label>
                <InputText placeholder="Code" value={Code} onChange={(e) => setCode(e.target.value)} disabled={!selectedBranch} readOnly/>
              </div>

              <div className="form-row">
                <label className="form-label">Department Name*</label>
                <InputText placeholder="Name" value={Name} onChange={(e) => setName(e.target.value)} disabled={!selectedBranch} />
              </div>



              <div className="form-row">
                <label className="form-label">Department Head*</label>
                <InputText placeholder="Department Head" value={Head} onChange={(e) => setHead(e.target.value)} disabled={!selectedBranch}/>
              </div>

              <div className="form-row">
                <label className="form-label">Status</label>
                <div className="radio">
                  <RadioButton
                    inputId="active"
                    name="Status"
                    value={true}
                    onChange={(e: RadioButtonChangeEvent) => setStatus(e.value)}
                    checked={status === true} disabled={!selectedBranch}
                  />
                  <label htmlFor="active" className="form-label">Active</label>

                  <RadioButton
                    inputId="inactive"
                    name="Status"
                    value={false}
                    onChange={(e: RadioButtonChangeEvent) => setStatus(e.value)}
                    checked={status === false} disabled={!selectedBranch}
                  />
                  <label htmlFor="inactive" className="form-label">Inactive</label>
                </div>
              </div>
           


        </div>
        <div className="button-container" style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
          <Toast ref={toast} />
          <Button label={loading ? "Inserting..." : "Insert Department"} onClick={handleInsert} disabled={loading} />

          <Button
            label="Lists"
            icon="pi pi-list"
            className="p-button-secondary"
            onClick={() => navigate("/DepartmentList")}
          />

          <Button
            label="Sub Department Entry"
            className="p-button-secondary"
            onClick={() => navigate("/SubDepartments")}
          />
        </div>


      </div>
    </>
  );
};

export default Department;
