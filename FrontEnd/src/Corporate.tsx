import axios from 'axios';
import { useRef, useState } from 'react'
import { Button, InputText, Toast } from './primereact-components/primeImport';
import { useNavigate } from 'react-router-dom';

interface Corporate {
    CorName: string;
    MobNo: string;
    CorAddress: string;
}



const Corporate = () => {
    const [Name, setName] = useState<string>('');
    const [Mobile, setMobile] = useState<string>('');
    const [Address, setAddress] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();
    const toast = useRef<Toast>(null);

    const handleInsert = async () => {
        if (!Name.trim() || !Mobile.trim() || !Address.trim()) {
            toast.current?.show({
               severity:'error',
                summary: 'Validation Error',
                detail: 'All fields are required!',
                life: 3000,
            });
            return;
        }
        setLoading(true);
        try {
            console.log("Payload before sending:", { Name, Mobile, Address });
            const payload: Corporate = {
                CorName: Name,
                MobNo: Mobile,
                CorAddress: Address
            };

            const response = await axios.post("http://localhost:5130/Corporate_Insert", payload);
            console.log("Insert Response:", response.data);

            toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Corporate inserted successfully', life: 3000 });

            setName('');
            setMobile('');
            setAddress('');
        } catch (err) {
            console.error(err);
            toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to insert corporate', life: 3000 });
        } finally {
            setLoading(false);
        }
    };

    // if (loading) return <p>Loading...</p>;
    // if (error) return <p style={{ color: "red" }}>{error}</p>;
    return (
        <>
            <Toast ref={toast} />
            <h2>Corporate Master</h2>
            <div className="container">

                <div className="form-container">

                    <div className="form-row">
                        <label className="form-label">Corporate Name*</label>
                        <InputText placeholder="Corporate Name" value={Name} onChange={(e) => setName(e.target.value)} />
                    </div>

                    <div className="form-row">
                        <label className="form-label">Mobile Number*</label>
                        <InputText placeholder="Mobile Number" value={Mobile} onChange={(e) => setMobile(e.target.value)} />
                    </div>

                    <div className="form-row">
                        <label className="form-label">Corporate Address*</label>
                        <InputText placeholder="Corporate Address" value={Address} onChange={(e) => setAddress(e.target.value)} />
                    </div>



                </div>
                <div className='button-container' style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
                    <Toast ref={toast} />

                    <Button label={loading ? "Inserting..." : "Insert Corporate"} onClick={handleInsert} disabled={loading} />
                    <Button
                        label="Lists"
                        icon="pi pi-list"
                        className="p-button-secondary"
                        onClick={() => navigate("/CorporateList")}
                    />

                    <Button
                        label="Branch Entry"
                        className="p-button-secondary"
                        onClick={() => navigate("/Branch")}
                    />

                </div>




            </div>
        </>
    )

}

export default Corporate
