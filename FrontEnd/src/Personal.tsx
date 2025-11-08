import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { Button, Calendar, Dropdown, InputText, RadioButton, Toast } from './primereact-components/primeImport';
import type { DropdownChangeEvent, RadioButtonChangeEvent } from './primereact-components/primeTypes';
import { useNavigate } from 'react-router-dom';
import Employeees from './Employees';



interface Employees {
  EmpId: number;
  EmpCode: string;
  FirstName: string;

}

interface Personal {
  EmpId: number;
  AadharNo: string;
  PANNo: string;
  Address1: string;
  Address2: string;
  Pincode: string;
  EmrContact: string;
  Qualification: string;
  PersonalEmail: string;
  ParentName: string;
  Vaccinated: Boolean;
}

const Personals = () => {
  const [employees, setEmployees] = useState<Employees[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<Employees | null>(null);

  const [AadharNo, setAadharNo] = useState<string>('');
  const [PANNo, setPANNo] = useState<string>('');
  const [Address1, setAddress1] = useState<string>('');
  const [Address2, setAddress2] = useState<string>('');
  const [Pincode, setPincode] = useState<string>('');
  const [EmrContact, setEmrContact] = useState<string>('');
  const [Qualification, setQualification] = useState<string>('');
  const [PersonalEmail, setPersonalEmail] = useState<string>('');
  const [ParentName, setParentName] = useState<string>('');
  const [Vaccinated, setVaccinated] = useState<boolean>(true);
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

  // 🔹 Insert new Department
  const handleInsert = async () => {
    if (!selectedEmployee) {
      toast.current?.show({ severity: 'warn', summary: 'Validation', detail: 'Please select the DropDown Details', life: 3000 });
      return;
    }

    if (!AadharNo.trim() || !PANNo.trim() || !Address1.trim() || !Address2.trim() || !Pincode.trim() || !ParentName.trim() || !Qualification.trim() || !PersonalEmail.trim() || !EmrContact.trim()) {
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


      const payload: Personal = {
        EmpId: selectedEmployee.EmpId,
        AadharNo: AadharNo,
        PANNo: PANNo,
        Address1: Address1,
        Address2: Address2,
        Pincode: Pincode,
        EmrContact: EmrContact,
        Qualification: Qualification,
        PersonalEmail: PersonalEmail,
        ParentName: ParentName,
        Vaccinated: Vaccinated


      };

      console.log("Payload before sending:", payload);
      const response = await axios.post("http://localhost:5130/Personal_Insert", payload);
      console.log("Insert Response:", response.data);

      toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Employee Personal Details inserted successfully', life: 3000 });

      setSelectedEmployee(null);
      setAadharNo('');
      setPANNo('');
      setAddress1('');
      setAddress2('');
      setPincode('');
      setEmrContact('');
      setQualification('');
      setPersonalEmail('');
      setParentName('');
      setVaccinated(true);

    } catch (error) {
      console.error(error);
      toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to insert Employee Personal Details', life: 3000 });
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
            <InputText placeholder="Aadhar No" value={AadharNo} onChange={(e) => setAadharNo(e.target.value)} disabled={!selectedEmployee} />
          </div>
          <div className="form-row">
            <label className="form-label">PAN Number*</label>
            <InputText placeholder="PAN No" value={PANNo} onChange={(e) => setPANNo(e.target.value)} disabled={!selectedEmployee} />
          </div>

          <div className="form-row">
            <label className="form-label">Permanent Address*</label>
            <InputText placeholder="Premenant Address" value={Address1} onChange={(e) => setAddress1(e.target.value)} disabled={!selectedEmployee} />
          </div>

          <div className="form-row">
            <label className="form-label">Current Address*</label>
            <InputText placeholder="Current Address" value={Address2} onChange={(e) => setAddress2(e.target.value)} disabled={!selectedEmployee} />
          </div>

          <div className="form-row">
            <label className="form-label">Pincode*</label>
            <InputText placeholder="Pincode" value={Pincode} onChange={(e) => setPincode(e.target.value)} disabled={!selectedEmployee} />
          </div>

          <div className="form-row">
            <label className="form-label">Emergency Contact Person*</label>
            <InputText placeholder="Name" value={ParentName} onChange={(e) => setParentName(e.target.value)} disabled={!selectedEmployee} />
          </div>

          <div className="form-row">
            <label className="form-label">Emergency Contact No*</label>
            <InputText placeholder="Mobile Number" value={EmrContact} onChange={(e) => setEmrContact(e.target.value)} disabled={!selectedEmployee} />
          </div>

          <div className="form-row">
            <label className="form-label">Qualification*</label>
            <InputText placeholder="Qualification" value={Qualification} onChange={(e) => setQualification(e.target.value)} disabled={!selectedEmployee} />
          </div>

          <div className="form-row">
            <label className="form-label">Personal Email*</label>
            <InputText placeholder="Email" value={PersonalEmail} onChange={(e) => setPersonalEmail(e.target.value)} disabled={!selectedEmployee} />
          </div>

          <div className="form-row">
            <label className="form-label">Vaccination Status</label>
            <div className="radio">
              <RadioButton
                inputId="Yes"
                name="Vaccinated"
                value={true}
                onChange={(e: RadioButtonChangeEvent) => setVaccinated(e.value)}
                checked={Vaccinated === true} disabled={!selectedEmployee}
              />
              <label htmlFor="Yes" className="form-label">Yes</label>

              <RadioButton
                inputId="No"
                name="Vaccinated"
                value={false}
                onChange={(e: RadioButtonChangeEvent) => setVaccinated(e.value)}
                checked={Vaccinated === false} disabled={!selectedEmployee}
              />
              <label htmlFor="No" className="form-label">No</label>
            </div>
          </div>




        </div>

        <div className="button-container" style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
          <Toast ref={toast} />
          <Button label={loading ? "Inserting..." : "Insert Emp-Personal"} onClick={handleInsert} disabled={loading} />

          <Button
            label="Lists"
            icon="pi pi-list"
            className="p-button-secondary"
            onClick={() => navigate("/PersonalList")}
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

export default Personals;
