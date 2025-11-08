import { useEffect, useState } from 'react'
import { Button, Column, DataTable } from './primereact-components/primeImport';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


interface Position {
    PosId: number;
    DesId: number;
    SubdepId: number;
    DeptId: number;
    CorId: number;
    BranchId: number;
    PosName: string;
    PosCode: string;
    Description: string;
    PosStatus: string;
    CreatedOn:string;
}

interface PositionApiResponse {
    Result: boolean;
    ErrorCode: string | null;
    Message: string;
    Data: {
        V_PositionView: Position[];
    };
}



const PositionList = () => {

    const [positions, setpositions] = useState<Position[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const payload = { "Pos_Id": 0 };
                const response = await axios.post<PositionApiResponse[]>("http://localhost:5130/Position_GetAll", payload);
                setpositions(response.data.Data.V_PositionView)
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
            <h2>Position List</h2>
            <div className="Table-container">
                <DataTable value={positions} paginator rows={5} tableStyle={{ minWidth: '70rem' }}>
                    <Column field="PosId" header="Position Id" sortable style={{ width: '25%' }}></Column>
                    <Column field="PosCode" header="Position Code" sortable style={{ width: '25%' }}></Column>
                    <Column field="PosName" header="Position Name" sortable style={{ width: '25%' }}></Column>
                    <Column field="Description" header="Description" sortable style={{ width: '25%' }}></Column>
                    <Column field="PosStatus" header="Status" sortable style={{ width: '25%' }} body={(rowData: Position) => (
                        <span style={{ color: rowData.PosStatus ? "green" : "red", fontWeight: 500 }}>
                            {rowData.PosStatus ? "Active" : "Inactive"}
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

export default PositionList
