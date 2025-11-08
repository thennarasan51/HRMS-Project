import { useEffect, useState } from 'react';
import { Button, Column, DataTable } from './primereact-components/primeImport';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface Employees {
    EmpId: number;
    PosId: number;
    DesId: number;
    CorId: number;
    BranchId: number;
    DeptId: number;
    SubdepId: number;
    EmpCode:number;
    FirstName: string;
    LastName: string;
    FatherName: string;
    Gender: string;
    DOB: string;
    Age: string;
    MaritalStatus: string;
    EmpMobNo: string;
    OfficialEmail: string;
    BloodGroup:string;
    DateJoining:string;
}

interface EmployeesApiResponse {
    Result: boolean;
    ErrorCode: string | null;
    Message: string;
    Data: {
        V_EmployeeView: Employees[];
    };
}

const EmployeesList = () => {
    const [employees, setEmployees] = useState<Employees[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const payload = { Emp_Id: 0 };
                const response = await axios.post<EmployeesApiResponse>(
                    'http://localhost:5130/Employees_GetAll',
                    payload
                );
                // Defensive fallback to empty array if data missing
                const employeeData = response.data?.Data?.V_EmployeeView ?? [];
                console.log('Employees from API:', employeeData);
                setEmployees(employeeData);
            } catch (err) {
                console.error(err);
                setError('Failed to load employee data');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <>
            <h2>Employees List</h2>
            <div className="Table-container">
                <DataTable
                    value={employees}
                    paginator
                    rows={5}
                    tableStyle={{ minWidth: '70rem' }}
                >
                    <Column field="EmpId" header="Emp ID" sortable />
                    <Column field="EmpCode" header="Emp Code" sortable />
                    <Column field="FirstName" header="First Name" sortable />
                    <Column field="LastName" header="Last Name" sortable />
                    <Column field="FatherName" header="Father Name" sortable />
                    <Column field="Gender" header="Gender" sortable />
                    {/* <Column
                        field="DOB"
                        header="Date of Birth"
                        sortable
                        style={{ width: '25%' }}
                        body={(rowData) => {
                            if (!rowData.DOB) return '';
                            const parts = rowData.DOB.split('-');
                            if (parts.length !== 3) return '';
                            const [day, month, year] = parts;
                            return `${day}-${month}-${year}`;
                        }}
                    /> */}

                    <Column field="Age" header="Age" sortable />
                    <Column field="MaritalStatus" header="Marital Status" sortable />
                    <Column field="EmpMobNo" header="Mobile Number" sortable />
                    <Column field="OfficialEmail" header="Email" sortable />
                    <Column field="DateJoining" header="Date of Joining" sortable />
                    <Column field="BloodGroup" header="Blood Group" sortable />
                </DataTable>
            </div>

            <div
                className="button-contain"
                style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}
            >
                <Button
                    icon="pi pi-arrow-left"
                    tooltip="Back"
                    tooltipOptions={{ position: 'bottom' }}
                    className="p-button-secondary"
                    onClick={() => navigate('/Position')}
                />
                <Button
                    icon="pi pi-arrow-right"
                    tooltip="Position Entry"
                    tooltipOptions={{ position: 'bottom' }}
                    className="p-button-secondary"
                    onClick={() => navigate('/Corporate')}
                />
            </div>
        </>
    );
};

export default EmployeesList;
