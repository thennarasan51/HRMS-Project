import { useEffect, useState } from 'react'
import { Button, Column, DataTable } from './primereact-components/primeImport';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


interface Branch {
    Branch_Id: Number;
    Cor_Id: Number;
    Location: string;
    Contact: string;
    CreatedOn: string
}

interface BranchApiResponse {
    Result: boolean;
    ErrorCode: string | null;
    Message: string;
    Data: {
        V_BranchView: Branch[];
    };
}



const BranchList = () => {

    const [branches, setbranches] = useState<Branch[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const payload = { "BranchId": 0 };
                const response = await axios.post<BranchApiResponse[]>("http://localhost:5130/Branch_GetAll", payload);
                setbranches(response.data.Data.V_BranchView)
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
            <h2>Branches List</h2>




            <div className="Table-container">
                <DataTable value={branches} paginator rows={5}  tableStyle={{ minWidth: '70rem' }}>
                    <Column field="BranchId" header="Branch Id" sortable style={{ width: '25%' }}></Column>
                    <Column field="CorId" header="Cor Id" sortable style={{ width: '25%' }}></Column>
                    <Column field="Location" header="Location" sortable style={{ width: '25%' }}></Column>
                    <Column field="Contact" header="Contact" sortable style={{ width: '25%' }}></Column>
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
                    onClick={() => navigate("/Branch")}
                />

                <Button
                    icon="pi pi-arrow-right"
                    tooltip="Department Entry" tooltipOptions={{ position: 'bottom' }}
                    className="p-button-secondary"
                    onClick={() => navigate("/Department")}
                />
            </div>

        </>
    )
}

export default BranchList
