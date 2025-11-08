import { useEffect, useState } from 'react';
import { Button, Column, DataTable } from './primereact-components/primeImport';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface Personal {
    PerId: number;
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
    Vaccinated: string;
}

interface PersonalApiResponse {
    Result: boolean;
    ErrorCode: string | null;
    Message: string;
    Data: {
        V_PersonalView: Personal[];
    };
}

const PersonalLists = () => {
    const [personals, setPersonals] = useState<Personal[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const payload = { Per_Id: 0 };
                const response = await axios.post<PersonalApiResponse>(
                    'http://localhost:5130/Personal_GetAll',
                    payload
                );
                // Defensive fallback to empty array if data missing
                const personalData = response.data?.Data?.V_PersonalView ?? [];
                console.log('Personal from API:', personalData);
                setPersonals(personalData);
            } catch (err) {
                console.error(err);
                setError('Failed to load Employee Personal data');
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
            <h2>Employee Personal List</h2>
            <div className="Table-container">
                <DataTable
                    value={personals}
                    paginator
                    rows={5}
                    tableStyle={{ minWidth: '70rem' }}
                >
                    <Column field="PerId" header="Personal ID" sortable />
                    <Column field="AadharNo" header="Aadhar Number" sortable />
                    {/* <Column field="PANNo" header="PAN Number" sortable /> */}
                    <Column field="Address1" header="Permanent Address" sortable />
                    <Column field="Address2" header="Current Address" sortable />
                    <Column field="Pincode" header="Pincode" sortable />
                    <Column field="ParentName" header="Emr-Con Person Name" sortable />
                    <Column field="EmrContact" header="Emr-Contact Number" sortable />
                    <Column field="Qualification" header="Qualification" sortable />
                    <Column field="PersonalEmail" header="Personal Email" sortable />
                    <Column field="Vaccinated" header="Vaccinated" sortable style={{ width: '25%' }} body={(rowData: Personal) => (
                        <span style={{ color: rowData.Vaccinated ? "green" : "red", fontWeight: 500 }}>
                            {rowData.Vaccinated ? "Yes" : "No"}
                        </span>
                    )}
                    />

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

export default PersonalLists;
