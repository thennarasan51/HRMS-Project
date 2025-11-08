import { useEffect, useState } from 'react'
import { Button, Column, DataTable } from './primereact-components/primeImport';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


interface Employee {
    EmpId: number;
    EmpCode: number;
    EMPName: string;
    FatherName: string;
    Gender: string;
    Age: string;
    MaritalStatus: string;
    MobNo: string;
    OfficialEmail: string;
    DateJoining: string;
    BloodGroup: string;
    AadharNo: string;
    PANNo: string;
    Address1: string;
    Address2: string;
    Pincode: string;
    Qualification: string;
    ParentName: string;
    EmrContact: string;
    Vaccinated: string;
    BankName: string;
    BankBranch: string;
    HolderName: string;
    AccNumber: string;
    IFSCCode: string;


}

interface EmployeeApiResponse {
    Result: boolean;
    ErrorCode: string | null;
    Message: string;
    Data: any;
}



const Employees = () => {

    const [employees, setemployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const payload = { "Emp_Id": 0 };
                const response = await axios.post<EmployeeApiResponse[]>("http://localhost:5130/Employee_GetAll_Entrysheet", payload);
                console.log('SERVER DATA:', response.data);

                // 2) get the list wherever it lives
                const rawList: any[] =
                    response.data?.Data?.SP_Response?.V_Employeelist ||
                    response.data?.Data?.V_Employeelog ||
                    response.data?.Data?.SP_Response ||
                    [];

                // 3) map server fields to client model (defensive: handle different names)
                const mapped: Employee[] = (Array.isArray(rawList) ? rawList : []).map((r: any): Employee => ({
                    EmpId: Number(r.EmpId ?? r.Emp_Id ?? r.EmployeeId ?? r.Id ?? r.empId ?? r.employee_id ?? 0
                    ),

                    EmpCode: Number(
                        r.EmpCode ?? r.Emp_Code ?? r.EmployeeCode ?? r.EmpNo ?? r.Code ?? 0
                    ),

                    EMPName: String(
                        r.EMPName ?? r.EmpName ?? r.EmployeeName ?? r.Name ?? r.FullName ?? ''
                    ),

                    FatherName: String(
                        r.FatherName ?? r.FathersName ?? r.Father ?? r.GuardianName ?? r.ParentName ?? ''
                    ),

                    Gender: String(
                        r.Gender ?? r.Sex ?? r.gender ?? ''
                    ),

                    Age: String(
                        // prefer Age; if missing and DOB provided, you may compute age separately
                        r.Age ?? r.EmployeeAge ?? r.AgeYears ?? (r.DOB ? String(r.DOB) : '') ?? ''
                    ),

                    MaritalStatus: String(
                        r.MaritalStatus ?? r.Marital_Status ?? r.Marital ?? r.IsMarried ?? ''
                    ),

                    MobNo: String(
                        r.MobNo ?? r.Mobile ?? r.MobileNo ?? r.Phone ?? r.ContactNo ?? ''
                    ),

                    OfficialEmail: String(
                        r.OfficialEmail ?? r.Email ?? r.Official_Email ?? r.WorkEmail ?? r.EmployeeEmail ?? ''
                    ),

                    DateJoining: String(
                        r.DateJoining ?? r.JoiningDate ?? r.DateOfJoining ?? r.JoinedOn ?? ''
                    ),

                    BloodGroup: String(
                        r.BloodGroup ?? r.Blood_Group ?? r.BG ?? ''
                    ),

                    AadharNo: String(
                        r.AadharNo ?? r.Aadhar_No ?? r.Aadhaar ?? r.AadhaarNo ?? ''
                    ),

                    PANNo: String(
                        r.PANNo ?? r.PAN ?? r.PanNumber ?? r.PAN_Number ?? ''
                    ),

                    Address1: String(
                        r.Address1 ?? r.Addr1 ?? r.AddressLine1 ?? r.Line1 ?? r.Address ?? ''
                    ),

                    Address2: String(
                        r.Address2 ?? r.Addr2 ?? r.AddressLine2 ?? r.Line2 ?? ''
                    ),

                    Pincode: String(
                        r.Pincode ?? r.PinCode ?? r.Pin ?? r.Zip ?? r.PostalCode ?? ''
                    ),

                    Qualification: String(
                        r.Qualification ?? r.Qual ?? r.Education ?? ''
                    ),

                    ParentName: String(
                        r.ParentName ?? r.Parent ?? r.GuardianName ?? ''
                    ),

                    EmrContact: String(
                        r.EmrContact ?? r.EmergencyContact ?? r.Emergency_Mobile ?? r.EmergencyPhone ?? r.EmgContact ?? ''
                    ),

                    Vaccinated: String(
                        r.Vaccinated ?? r.IsVaccinated ?? r.VaccinationStatus ?? r.Vaccination ?? ''
                    ),

                    BankName: String(
                        r.BankName ?? r.Bank ?? r.Bank_Name ?? ''
                    ),

                    BankBranch: String(
                        r.BankBranch ?? r.Bank_Branch ?? r.Branch ?? ''
                    ),

                    HolderName: String(
                        r.HolderName ?? r.AccountHolder ?? r.Holder ?? r.BeneficiaryName ?? ''
                    ),

                    AccNumber: String(
                        r.AccNumber ?? r.AccountNumber ?? r.Account_No ?? r.AccNo ?? ''
                    ),

                    IFSCCode: String(
                        r.IFSCCode ?? r.IFSC ?? r.Ifsc ?? r.IFSC_Code ?? ''
                    ),
                }));

                setemployees(mapped);
            } catch (err) {
                console.error('Fetch error:', err);
                setError('Failed to load data');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);
    if (loading) return <p>Loading...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;

    // useEffect(() => {
    //     CorporateService.getcorporatesMini().then(data => setcorporates(data:any));
    // }, []);
    return (
        <>
            <h2>Overall Master List</h2>
            <div className="Table-container">
                <DataTable value={employees} paginator rows={5} tableStyle={{ minWidth: '100rem' }}>
                    <Column field="EmpId" header="EmpID" sortable />                    
                    <Column field="EMPName" header="Name" sortable />                    
                    <Column field="FatherName" header="FatherName" sortable />
                    <Column field="Gender" header="Gender" sortable />
                    <Column field="Age" header="Age" sortable />
                    
                    <Column field="MobNo" header="MobileNo" sortable />
                    <Column field="OfficialEmail" header="Email" sortable />
                   
                    <Column field="AadharNo" header="AadharNo" sortable />
                    {/* <Column field="PANNo" header="PAN Number" sortable /> */}
                    {/* <Column field="Address1" header="Permanent" sortable />
                    <Column field="Address2" header="Current" sortable /> */}
                    <Column field="Pincode" header="Pincode" sortable />
                    <Column field="ParentName" header="Emr-Con Person" sortable />
                    <Column field="EmrContact" header="Emr-Contact No" sortable />
                    <Column field="Qualification" header="Qualification" sortable />
                    <Column field="PersonalEmail" header="Per_Email" sortable />
                    {/* <Column field="Vaccinated" header="Vaccinated" sortable style={{ width: '25%' }} body={(rowData: Employee) => (
                        <span style={{ color: rowData.Vaccinated ? "green" : "red", fontWeight: 500 }}>
                            <Column field="BankName" header="Bank Name" sortable />
                    <Column field="PANNo" header="PAN Number" sortable /> */}
                    <Column field="BankBranch" header="Branch Name" sortable />
                    <Column field="HolderName" header="Account Holder" sortable />
                    <Column field="AccNumber" header="Account Number" sortable />
                            



                </DataTable>
            </div>
            <div className="button-contain" style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>


                <Button
                    // label="Back"
                    icon="pi pi-arrow-left"
                    tooltip="Back" tooltipOptions={{ position: 'bottom' }}
                    className="p-button-secondary"
                    onClick={() => navigate("/Position")}
                />

                <Button
                    icon="pi pi-arrow-right"
                    tooltip="Position Entry" tooltipOptions={{ position: 'bottom' }}
                    className="p-button-secondary"
                    onClick={() => navigate("/Corporate")}
                />
            </div>

        </>
    )
}

export default Employees
