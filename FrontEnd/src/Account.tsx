import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { Button, Dropdown, InputText, Toast } from './primereact-components/primeImport';
import type { DropdownChangeEvent} from './primereact-components/primeTypes';
import { useNavigate } from 'react-router-dom';




interface Employees {
  EmpId: number;
  EmpCode: string;
  FirstName: string;


}

interface Personal {
  PerId: number;
  EmpId: number;
  AadharNo: string;
  PANNo: string;
}

interface Account {
  EmpId: number;
  PerId: number;
  BankName: string;
  BankBranch: string;
  HolderName: string;
  AccNumber: string;
  IFSCCode: string;
}

const Accounts = () => {
  const [employees, setEmployees] = useState<Employees[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<Employees | null>(null);

  const [personals, setPersonals] = useState<Personal[]>([]);
  const [selectedPersonal, setSelectedPersonal] = useState<Personal | null>(null);

  const [AadharNo, setAadharNo] = useState<string>('');
  const [PANNo, setPANNo] = useState<string>('');

  const [BankName, setBankName] = useState<string>('');
  const [BankBranch, setBankBranch] = useState<string>('');
  const [HolderName, setHolderName] = useState<string>('');
  const [AccNumber, setAccNumber] = useState<string>('');
  const [IFSCCode, setIFSCCode] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [showPopup, setShowPopup] = useState<boolean>(false);



  const navigate = useNavigate();
  const toast = useRef<Toast>(null);



  // 🔹 Fetch Corporate Names from backend when component loads


  useEffect(() => {
    const fetchEmployeess = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5130/Employees_GetAll",
          { Emp_Id: 0 }, // this is the request body
          { headers: { "Content-Type": "application/json" } } // optional config
        );
        setEmployees(res.data?.Data?.V_EmployeeView || []);
      } catch (error) {
        console.error("Error fetching Employee:", error);
        toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to load Employee', life: 3000 });
      }
    };

    fetchEmployeess();
  }, []);


  useEffect(() => {
    const fetchPersonals = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5130/Personal_GetAll",
          { Per_Id: 0 }, // this is the request body
          { headers: { "Content-Type": "application/json" } } // optional config
        );
        setPersonals(res.data?.Data?.V_PersonalView || []);
      } catch (error) {
        console.error("Error fetching Personal List:", error);
        toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to load Employee Personal List', life: 3000 });
      }
    };

    fetchPersonals();
  }, []);

  useEffect(() => {
    if (!selectedEmployee) {
      // clear personal fields when no employee selected
      setSelectedPersonal(null);
      setAadharNo('');
      setPANNo('');

      return;
    }

    // find personal record matching EmpId
    const found = personals.find(p => p.EmpId === selectedEmployee.EmpId) || null;
    setSelectedPersonal(found);

    // populate fields (use empty string fallback)
    setAadharNo(found?.AadharNo ?? '');
    setPANNo(found?.PANNo ?? '');


  }, [selectedEmployee, personals]);



  // 🔹 Insert new Department
  const handleInsert = async () => {
    if (!selectedEmployee) {
      toast.current?.show({ severity: 'warn', summary: 'Validation', detail: 'Please select the DropDown Details', life: 3000 });
      return;
    }

    if (!selectedPersonal) {
      toast.current?.show({ severity: 'warn', summary: 'Validation', detail: 'Please select the DropDown Details', life: 3000 });
      return;
    }

    if (!BankName.trim() || !BankBranch.trim() || !HolderName.trim() || !AccNumber.trim() || !IFSCCode.trim()) {
      toast.current?.show({
        severity: 'error',
        summary: 'Validation Error',
        detail: 'Please Fill required Fields!',
        life: 3000,
      });
      return;
    }

    setLoading(true);
    try {


      const payload: Account = {
        EmpId: selectedEmployee.EmpId,
        PerId: selectedPersonal?.PerId,
        BankName: BankName,
        BankBranch: BankBranch,
        HolderName: HolderName,
        AccNumber: AccNumber,
        IFSCCode: IFSCCode


      };

      console.log("Payload before sending:", payload);
      const response = await axios.post("http://localhost:5130/Account_Insert", payload);
      console.log("Insert Response:", response.data);

      toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Account Details inserted successfully', life: 3000 });

      setSelectedEmployee(null);
      setBankName('');
      setBankBranch('');
      setHolderName('');
      setAccNumber('');
      setIFSCCode('');

    } catch (error) {
      console.error(error);
      toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to insert Account Details', life: 3000 });
    } finally {
      setLoading(false);
    }
  };


  return (
    <>
      <Toast ref={toast} />

      <h2>Employee Personal Details</h2>
      <div className="container">
        <div className="form-container">
          <div className="form-row">
            <label className="form-label">Employee Name*</label>
            <Dropdown
              value={selectedEmployee}
              onChange={(e: DropdownChangeEvent) => setSelectedEmployee(e.value)}
              options={employees}
              optionLabel="FirstName"
              placeholder="Select Employee"
              className="w-full md:w-14rem"
              itemTemplate={(option) => `${option.FirstName} (${option.EmpCode})`}
              valueTemplate={(option) => option ? `${option.FirstName} (${option.EmpCode})` : 'Select Employee'}
            />

          </div>

          <div className="form-row">
            <label className="form-label">Aadhar Number*</label>
            <InputText placeholder="Aadhar No" value={AadharNo} onChange={(e) => setAadharNo(e.target.value)} readOnly disabled={!selectedEmployee} />
          </div>

          {/* <div className="form-row">
            <label className="form-label">PAN Number*</label>
            <InputText placeholder="PAN No" value={PANNo} onChange={(e) => setPANNo(e.target.value)} readOnly disabled={!selectedEmployee} />
          </div> */}


          <div className="form-row">
            <label className="form-label">Bank Name*</label>
            <InputText placeholder="Bank Name" value={BankName} onChange={(e) => setBankName(e.target.value)} disabled={!selectedEmployee} />
          </div>

          <div className="form-row">
            <label className="form-label">Bank Branch*</label>
            <InputText placeholder="Bank Branch" value={BankBranch} onChange={(e) => setBankBranch(e.target.value)} disabled={!selectedEmployee} />
          </div>

          <div className="form-row">
            <label className="form-label">Account Holder Name* (as per Passbook)</label>
            <InputText placeholder="Holder Name" value={HolderName} onChange={(e) => setHolderName(e.target.value)} disabled={!selectedEmployee} />
          </div>

          <div className="form-row">
            <label className="form-label">Account Number*</label>
            <InputText placeholder="Account Number" value={AccNumber} onChange={(e) => setAccNumber(e.target.value)} disabled={!selectedEmployee} />
          </div>

          <div className="form-row">
            <label className="form-label">IFSC Code*</label>
            <InputText placeholder="IFSC Code" value={IFSCCode} onChange={(e) => setIFSCCode(e.target.value)} disabled={!selectedEmployee} />
          </div>






        </div>

        <div className="button-container" style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
          <Toast ref={toast} />
          <Button label={loading ? "Inserting..." : "Insert Account"} onClick={handleInsert} disabled={loading} />

          <Button
            label="Lists"
            icon="pi pi-list"
            className="p-button-secondary"
            onClick={() => navigate("/AccountList")}
          />

          <Button
            label="Corporate Entry"
            className="p-button-secondary"
            onClick={() => navigate("/Home")}
          />
        </div>


      </div>
    </>
  );
};

export default Accounts;
