import React, { useRef, useState } from "react";
import "./UserReg.css";
import {
    Button,
    Calendar,
    InputNumber,
    InputText,
    Password,
    RadioButton,
    Toast,
    Dropdown,
    ToggleButton,
} from "./primereact-components/primeImport";
import type { InputNumberValueChangeEvent } from "primereact/inputnumber";
import { useNavigate, type Navigate } from "react-router-dom";

const UserReg = () => {
    const [name, setName] = useState("");
    const [mobile, setMobile] = useState("");
    const [email, setEmail] = useState("");
    const [dob, setDob] = useState<Date | null>(null);
    const [aadhar, setAadhar] = useState<number>();
    const [gender, setGender] = useState<string>("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState<string>("");
    const [checked, setChecked] = useState(false);
    const navigate = useNavigate();


    const toast = useRef<Toast>(null);

    const roleOptions = [
        { label: "Admin", value: "Admin" },
        { label: "User", value: "User" },
    ];

    const validateEmail = (email: string) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const showError = (msg: string) =>
        toast.current?.show({
            severity: "error",
            summary: "Error",
            detail: msg,
            life: 3000,
        });

    const showSuccess = (msg: string) =>
        toast.current?.show({
            severity: "success",
            summary: "Success",
            detail: msg,
            life: 3000,
        });

    const handleSubmit = () => {
        if (!name.trim()) return showError("Name is required.");
        if (!email.trim() || !validateEmail(email))
            return showError("Enter a valid email address.");
        if (mobile.length !== 10) return showError("Mobile must be 10 digits.");
        if (!dob) return showError("Select your Date of Birth.");
        if (!gender) return showError("Select your gender.");
        if (!role) return showError("Please choose your role.");
        if (password.length < 6)
            return showError("Password must be at least 6 characters.");
        if (password !== confirmPassword)
            return showError("Passwords do not match.");
        if (!checked) return showError("Please accept terms and conditions.");

        showSuccess("User registered successfully!");
    };

    return (
        <div>
            <Toast ref={toast} />

            <div className="user-reg-page">
                <h2>HRMS User Registration</h2>
                <div className="background-overlay" />
                <Toast ref={toast} />
                <div className="form-card">
                    <div className="form-grid">
                        {/* Left Column */}

                        <div className="form-item">

                            <label>Name</label>
                            <InputText value={name} onChange={(e) => setName(e.target.value)} />
                        </div>
                        <div className="form-item\">

                            <label>Email</label>
                            <InputText
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="example@domain.com"
                            />
                        </div>
                        <div className="form-item\">
                            <label>Mobile Number</label>
                            <InputText
                                value={mobile}
                                onChange={(e) =>
                                    /^\d*$/.test(e.target.value) && setMobile(e.target.value)
                                }
                                maxLength={10}
                                placeholder="10-digit number"
                            />
                        </div>

                        <div className="form-item\">

                            <label>Date of Birth</label>
                            <Calendar
                                value={dob}
                                onChange={(e) => setDob(e.value)}
                                dateFormat="dd-mm-yy"
                                showIcon
                                placeholder="dd-mm-yyyy"
                            />
                        </div>
                        <div className="form-item\">

                            <label>Aadhar Number</label>
                            <InputNumber
                                value={aadhar}
                                onValueChange={(e: InputNumberValueChangeEvent) =>
                                    setAadhar(e.value ?? 0)
                                }
                                useGrouping={false}
                                maxLength={12}
                                placeholder="12-digit Aadhar"
                            />
                        </div>

                        {/* Right Column */}
                        <div className="form-item\">

                            <label>Gender</label>
                            <div className="radio-group">
                                {["Male", "Female", "Other"].map((g) => (
                                    <div key={g} className="radio-item">
                                        <RadioButton
                                            inputId={g}
                                            name="gender"
                                            value={g}
                                            onChange={(e) => setGender(e.value)}
                                            checked={gender === g}
                                        />
                                        <label htmlFor={g}>{g}</label>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="form-item\">

                            <label>Role</label>
                            <Dropdown
                                value={role}
                                options={roleOptions}
                                onChange={(e) => setRole(e.value)}
                                placeholder="Select Role"
                            />
                        </div>
                        <div className="form-item">


                            <label>Username</label>
                            <InputText
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Create username"
                            />
                        </div>
                        <div className="form-item">


                            <label>Password</label>
                            <Password
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                toggleMask
                                feedback={false}
                            />
                        </div>

                        <div className="form-item">

                            <label>Confirm Password</label>
                            <Password
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                toggleMask
                                feedback={false}
                            />
                        </div>

                        <div className="button-contain">
                            <label>Verify the Details and Accept</label>
                            <ToggleButton
                                onLabel="Details Verified"
                                offLabel="Rejected"
                                onIcon="pi pi-check"
                                offIcon="pi pi-times"
                                checked={checked}
                                onChange={(e) => setChecked(e.value)}
                            />
                        </div>




                    </div>
                    <div className="button-container">
                        <Button label="Submit" severity="success" onClick={handleSubmit} />
                        <Button
                            label="Clear"
                            severity="info"
                            onClick={() => window.location.reload()}
                        />
                        <Button
                            label="Cancel"
                            severity="danger"
                            onClick={() => navigate('/UserLogin')}
                        />
                    </div>
                </div>
            </div>
        </div>

    );
};

export default UserReg;
