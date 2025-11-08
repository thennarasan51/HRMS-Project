import { useEffect, useState } from 'react'
import { Button, Column, DataTable } from './primereact-components/primeImport';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


interface Corporate {
    CorId: number;
    CorName: string;
    MobNo: string;
    CorAddress: string;
    Location: string;
    Contact: string;
    DeptName: string;
    DeptHead: string;
    SubdepName: string;
    DesName: string;
    DesLevel: string;
    PosName: string;

}

interface CorporateApiResponse {
    Result: boolean;
    ErrorCode: string | null;
    Message: string;
    Data: any;
}



const Corporates = () => {

    const [corporates, setcorporates] = useState<Corporate[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const payload = { "Cor_Id": 0 };
                const response = await axios.post<CorporateApiResponse[]>("http://localhost:5130/Corporate_GetAll_Entrysheet", payload);
                console.log('SERVER DATA:', response.data);

                // 2) get the list wherever it lives
                const rawList: any[] =
                    response.data?.Data?.SP_Response?.V_Corporatelist ||
                    response.data?.Data?.V_Corporatelog ||
                    response.data?.Data?.SP_Response ||
                    [];

                // 3) map server fields to client model (defensive: handle different names)
                const mapped = (Array.isArray(rawList) ? rawList : []).map((r: any) => ({
                    CorId: r.CorId ?? r.Cor_Id ?? r.CorID ?? r.CorIdDB ?? 0,
                    CorName: r.CorName ?? r.Cor_Name ?? r.Corname ?? r.CorporateName ?? '',
                    MobNo: r.MobNo ?? r.Mob_No ?? r.Mobile ?? r.ContactNo ?? '',
                    CorAddress: r.CorAddress ?? r.Cor_Address ?? r.Address ?? '',
                    Location: r.Location ?? r.BranchLocation ?? r.LocationName ?? '',
                    Contact: r.Contact ?? r.BranchContact ?? r.Branch_Contact ?? '',
                    DeptName: r.DeptName ?? r.Dept_Name ?? r.Department ?? '',
                    DeptHead: r.DeptHead ?? r.Dept_Head ?? r.Dept_HeadName ?? '',
                    SubdepName: r.SubdepName ?? r.SubDepName ?? r.Sub_Dep ?? '',
                    DesName: r.DesName ?? r.Des_Name ?? r.Designation ?? '',
                    DesLevel: r.DesLevel ?? r.Des_Level ?? r.DesignationLevel ?? '',
                    PosName: r.PosName ?? r.Pos_Name ?? r.Position ?? '',
                }));

                setcorporates(mapped);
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
                <DataTable value={corporates} paginator rows={5} tableStyle={{ minWidth: '100rem' }}>
                    <Column field="CorId" header="Corporate Id" sortable style={{ width: '25%' }}></Column>
                    <Column field="CorName" header="Corporate Name" sortable style={{ width: '25%' }}></Column>
                    <Column field="MobNo" header="Corporate Contact" sortable style={{ width: '25%' }}></Column>
                    <Column field="CorAddress" header="Corporate Address" sortable style={{ width: '25%' }}></Column>
                    <Column field="Location" header="Branch Location" sortable style={{ width: '25%' }}></Column>
                    <Column field="Contact" header="Branch Contact" sortable style={{ width: '25%' }}></Column>
                    <Column field="DeptName" header="Dept Name" sortable style={{ width: '25%' }}></Column>
                    <Column field="DeptHead" header="Dept Head" sortable style={{ width: '25%' }}></Column>
                    {/* <Column field="SubdepName" header="Sub Dep Name" sortable style={{ width: '25%' }}></Column> */}
                    <Column field="DesName" header="Designation" sortable style={{ width: '25%' }}></Column>
                    <Column field="DesLevel" header="Designation Level" sortable style={{ width: '25%' }}></Column>
                    <Column field="PosName" header="Position" sortable style={{ width: '25%' }}></Column>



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

export default Corporates
