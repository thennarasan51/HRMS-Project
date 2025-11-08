import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { Button, Dropdown, InputText, Toast } from './primereact-components/primeImport';
import type { DropdownChangeEvent } from './primereact-components/primeTypes';
import { useNavigate } from 'react-router-dom';

interface Corporate {
    CorId: number; // assuming your backend provides an ID
    CorName: string;
}

interface Branch {
    CorId: number;
    Location: string;
    Contact: string;
}

const Branch = () => {
    const [corporates, setCorporates] = useState<Corporate[]>([]);
    const [selectedCorporate, setSelectedCorporate] = useState<Corporate | null>(null);
    const [Location, setLocation] = useState<string>('');
    const [Contact, setContact] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();
    const toast = useRef<Toast>(null);

    // 🔹 Fetch Corporate Names from backend when component loads
    useEffect(() => {
        const fetchCorporates = async () => {
            try {
                const res = await axios.post(
                    "http://localhost:5130/Corporate_GetAll",
                    { CorId: 0 }, // this is the request body
                    { headers: { "Content-Type": "application/json" } } // optional config
                );
                setCorporates(res.data?.Data?.V_CorporateView || []);
            } catch (error) {
                console.error("Error fetching corporates:", error);
                toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to load corporates', life: 3000 });
            }
        };

        fetchCorporates();
    }, []);

    // 🔹 Insert new Branch
    const handleInsert = async () => {
        if (!Location.trim() || !Contact.trim()) {
            toast.current?.show({
                severity: 'error',
                summary: 'Validation Error',
                detail: 'All fields are required!',
                life: 3000,
            });
            return;
        }
        if (!selectedCorporate) {
            toast.current?.show({ severity: 'warn', summary: 'Validation', detail: 'Please select a corporate', life: 3000 });
            return;
        }

        setLoading(true);
        try {
            console.log("Payload before sending:", { selectedCorporate, Location, Contact });

            const payload: Branch = {
                CorId: selectedCorporate.CorId, // send ID to backend
                Location,
                Contact,
            };

            const response = await axios.post("http://localhost:5130/Branch_Insert", payload);
            console.log("Insert Response:", response.data);

            toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Branch inserted successfully', life: 3000 });

            setSelectedCorporate(null);
            setLocation('');
            setContact('');
        } catch (err) {
            console.error(err);
            toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to insert branch', life: 3000 });
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Toast ref={toast} />
            <h2>Branch Master</h2>
            <div className="container">
                <div className="form-container">
                    <div className="form-row">
                        <label className="form-label">Corporate Name*</label>
                        <Dropdown
                            value={corporates}
                            onChange={(e: DropdownChangeEvent) => setSelectedCorporate(e.value)}
                            options={corporates}
                            optionLabel="CorName"
                            placeholder="Select Corporate"
                            className="w-full md:w-14rem"
                        />
                    </div>

                    <div className="form-row">
                        <label className="form-label">Branch Location*</label>
                        <InputText placeholder="Location" value={Location} onChange={(e) => setLocation(e.target.value)} disabled={!selectedCorporate}/>
                        
                    </div>

                    <div className="form-row">
                        <label className="form-label">Branch Contact*</label>
                        <InputText placeholder="Contact" value={Contact} onChange={(e) => setContact(e.target.value)} disabled={!selectedCorporate}/>
                        
                    </div>


                </div>
                <div className="button-container" style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
                    <Toast ref={toast} />
                    <Button label={loading ? "Inserting..." : "Insert Branch"} onClick={handleInsert} disabled={loading} />

                    <Button
                        label="Lists"
                        icon="pi pi-list"
                        className="p-button-secondary"
                        onClick={() => navigate("/BranchList")}
                    />

                    <Button
                        label="Department Entry"
                        className="p-button-secondary"
                        onClick={() => navigate("/Department")}
                    />
                </div>



            </div>
        </>
    );
};

export default Branch;
