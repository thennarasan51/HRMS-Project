import { useEffect, useState } from 'react';
import { Button, Column, DataTable } from './primereact-components/primeImport';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';



interface Account {
    AccId: number;
    BankName: string;
    BankBranch: string;
    HolderName: string;
    AccNumber: string;
    IFSCCode: string;
    CreatedOn: string;

}



interface AccountApiResponse {
    Result: boolean;
    ErrorCode: string | null;
    Message: string;
    Data: {
        V_AccountView: Account[];
    };
}

const AccountLists = () => {

    const [accounts, setAccounts] = useState<Account[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
   



    useEffect(() => {
        const fetchData = async () => {
            try {
                const payload = { Acc_Id: 0 };
                const response = await axios.post<AccountApiResponse>(
                    'http://localhost:5130/Account_GetAll',
                    payload
                );
                // Defensive fallback to empty array if data missing
                const accountData = response.data?.Data?.V_AccountView ?? [];
               
                console.log('Account from API:', accountData);
                setAccounts(accountData);
            } catch (err) {
                console.error(err);
                setError('Failed to load Account data');
            } finally {
                setLoading(false);
            }
        };


        fetchData();
    }, []);

    const renderIfsc = (rowData: Account) => {
        const v = rowData?.IFSCCode ?? '';
        if (!v) return '—';
        const ok = /^[A-Z]{4}0[A-Z0-9]{6}$/.test(v);
        return ok ? v : `${v} (invalid)`;
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <>
            <h2>Employee Personal List</h2>
            <div className="Table-container">
                <DataTable
                    value={accounts}
                    paginator
                    rows={5}
                    rowsPerPageOptions={[5, 10, 20, 25, 30]}
                    tableStyle={{ minWidth: '70rem' }}
                >
                    <Column field="AccId" header="Account ID" sortable />
                    <Column field="BankName" header="Bank Name" sortable />
                    {/* <Column field="PANNo" header="PAN Number" sortable /> */}
                    <Column field="BankBranch" header="Branch Name" sortable />
                    <Column field="HolderName" header="Account Holder" sortable />
                    <Column field="AccNumber" header="Account Number" sortable />
                    {/* <Column field="IFSCCode" header="IFSC Code" sortable  /> */}
                    <Column field="CreatedOn" header="Created Date" sortable style={{ width: '25%' }} body={(rowData) => {
                        const date = new Date(rowData.CreatedOn);
                        const day = String(date.getDate()).padStart(2, '0');
                        const month = String(date.getMonth() + 1).padStart(2, '0');
                        const year = date.getFullYear();
                        return `${day}-${month}-${year}`;
                    }}></Column>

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
                    onClick={() => navigate('/Account')}
                />
                <Button
                    icon="pi pi-arrow-right"
                    tooltip="Position Entry"
                    tooltipOptions={{ position: 'bottom' }}
                    className="p-button-secondary"
                    onClick={() => navigate('/Home')}
                />
            </div>
        </>
    );
};

export default AccountLists;
