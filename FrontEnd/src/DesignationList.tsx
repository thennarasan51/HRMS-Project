import { useEffect, useState } from 'react'
import { Button, Column, DataTable } from './primereact-components/primeImport';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


interface Designation {
    DesId: number;
    SubdepId: number;
    DeptId: number;
    CorId: number;
    BranchId: number;
    DesName: string;
    DesCode: string;
    DesLevel: string;
    Description: string;
    DesStatus: string;
    CreatedOn:string;
}

interface DesignationApiResponse {
    Result: boolean;
    ErrorCode: string | null;
    Message: string;
    Data: {
        V_DesignationView: Designation[];
    };
}



const DesignationList = () => {

    const [designations, setdesignations] = useState<Designation[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const payload = { "Des_Id": 0 };
                const response = await axios.post<DesignationApiResponse[]>("http://localhost:5130/Designation_GetAll", payload);
                setdesignations(response.data.Data.V_DesignationView)
            } catch (error) {
                console.error(error);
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
            <h2>Designation List</h2>
            <div className="Table-container">
                <DataTable value={designations} paginator rows={8}  tableStyle={{ minWidth: '70rem' }}>
                    <Column field="DesId" header="Designation Id" sortable style={{ width: '25%' }}></Column>
                    <Column field="DesCode" header="Designation Code" sortable style={{ width: '25%' }}></Column>
                    <Column field="DesName" header="Designation Name" sortable style={{ width: '25%' }}></Column>
                    <Column field="DesLevel" header="Designation Level" sortable style={{ width: '25%' }}></Column>
                    <Column field="Description" header="Description" sortable style={{ width: '25%' }}></Column>
                    <Column field="DesStatus" header="Status" sortable style={{ width: '25%' }} body={(rowData: Designation) => (
                        <span style={{ color: rowData.DesStatus ? "green" : "red", fontWeight: 500 }}>
                            {rowData.DesStatus ? "Active" : "Inactive"}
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
                    onClick={() => navigate("/Designation")}
                />

                <Button
                    icon="pi pi-arrow-right"
                    tooltip="Position Entry" tooltipOptions={{ position: 'bottom' }}
                    className="p-button-secondary"
                    onClick={() => navigate("/Position")}
                />
            </div>

        </>
    )
}

export default DesignationList
