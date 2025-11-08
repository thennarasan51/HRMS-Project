import { useEffect, useState } from 'react'
import { Button, Column, DataTable } from './primereact-components/primeImport';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


interface Department {
    DeptId: number;
    CorId: number;
    BranchId: number;
    DeptName: string;
    DeptCode: string;
    DeptHead: string;
    DeptStatus: boolean;
    CreatedOn: string;
}

interface DepartmentApiResponse {
    Result: boolean;
    ErrorCode: string | null;
    Message: string;
    Data: {
        V_DepartmentView: Department[];
    };
}



const DepartmentList = () => {

    const [departments, setdepartments] = useState<Department[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const payload = { "Dept_Id": 0 };
                const response = await axios.post<DepartmentApiResponse[]>("http://localhost:5130/Department_GetAll", payload);
                setdepartments(response.data.Data.V_DepartmentView)
            } catch (err) {
                console.error(err);
                setError("Failed to load data");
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
            <h2>Department List</h2>


            <div className="Table-container">
                <DataTable value={departments} paginator rows={5} tableStyle={{ minWidth: '70rem' }}>
                    <Column field="DeptId" header="Department Id" sortable style={{ width: '25%' }}></Column>
                    <Column field="DeptName" header="Department Name" sortable style={{ width: '25%' }}></Column>
                    <Column field="DeptCode" header="Department Code" sortable style={{ width: '25%' }}></Column>
                    <Column field="DeptHead" header="Head of the Department" sortable style={{ width: '25%' }}></Column>
                    <Column field="DeptStatus" header="Status" sortable style={{ width: '25%' }} body={(rowData: Department) => (
                        <span style={{ color: rowData.DeptStatus ? "green" : "red", fontWeight: 500 }}>
                            {rowData.DeptStatus ? "Active" : "Inactive"}
                        </span>
                    )}
                    />
                    <Column field="CreatedOn" header="Created Date" sortable style={{ width: '25%' }} body={(rowData) => {
                        const date = new Date(rowData.CreatedOn);
                        const day = String(date.getDate()).padStart(2, '0');
                        const month = String(date.getMonth() + 1).padStart(2, '0');
                        const year = date.getFullYear();
                        return `${day}-${month}-${year}`;
                    }}></Column>
                </DataTable>
            </div>
            <div className="button-contain" style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>


                <Button
                    // label="Back"
                    icon="pi pi-arrow-left"
                    tooltip="Back" tooltipOptions={{ position: 'bottom' }}
                    className="p-button-secondary"
                    onClick={() => navigate("/Department")}
                />

                <Button
                    icon="pi pi-arrow-right"
                    tooltip="Sub-Dept Entry" tooltipOptions={{ position: 'bottom' }}
                    className="p-button-secondary"
                    onClick={() => navigate("/SubDepartment")}
                />
            </div>
        </>
    )
}

export default DepartmentList
