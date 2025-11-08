import { useEffect, useState } from 'react'
import { Button, Column, DataTable } from './primereact-components/primeImport';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


interface SubDepartment {
    SubdepId: number;
    DeptId: number;
    CorId: number;
    BranchId: number;
    SubdepName: string;
    subdepCode: string;
    Description: string;
    SubdepStatus: string;
    CreatedOn:string;
}

interface SubDepartmentApiResponse {
    Result: boolean;
    ErrorCode: string | null;
    Message: string;
    Data: {
        V_DepartmentView: SubDepartment[];
    };
}



const SubDepartmentList = () => {

    const [subdepartments, setSubdepartments] = useState<SubDepartment[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const payload = { "Subdept_Id": 0 };
                const response = await axios.post<SubDepartmentApiResponse[]>("http://localhost:5130/SubDepartment_GetAll", payload);
                setSubdepartments(response.data.Data.V_SubDepartmentView)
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
            <h2>Sub-Department List</h2>
            <div className="Table-container">
                <DataTable value={subdepartments} paginator rows={8} tableStyle={{ minWidth: '70rem' }}>
                    <Column field="SubdepId" header="Sub-Dept Id" sortable style={{ width: '25%' }}></Column>
                    <Column field="SubdepName" header="Sub-Dept Name" sortable style={{ width: '25%' }}></Column>
                    <Column field="SubdepCode" header="Sub-Dept Code" sortable style={{ width: '25%' }}></Column>
                    <Column field="Description" header="Description" sortable style={{ width: '25%' }}></Column>
                    <Column field="SubdepStatus" header="Status" sortable style={{ width: '25%' }} body={(rowData: SubDepartment) => (
                        <span style={{ color: rowData.SubdepStatus ? "red" : "green", fontWeight: 500 }}>
                            {rowData.SubdepStatus ? "Inactive" : "Active"}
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
                    onClick={() => navigate("/SubDepartment")}
                />

                <Button
                    icon="pi pi-arrow-right"
                    tooltip="Designation Entry" tooltipOptions={{ position: 'bottom' }}
                    className="p-button-secondary"
                    onClick={() => navigate("/Designation")}
                />
            </div>

        </>
    )
}

export default SubDepartmentList
