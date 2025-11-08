// UserLogin.tsx (updated)
// Save this as UserLogin.tsx and the CSS snippet below as UserLogin.css
// Notes: keep your existing PhotoService and primereact imports. This component
// is written to fit into a typical React + PrimeReact app (TypeScript). If you're
// using JS, remove types.

import React, { useEffect, useRef, useState } from "react";
import { PhotoService } from "./PhotoService";
import { Button, FloatLabel, InputText, Password, Toast } from "./primereact-components/primeImport";
import { useNavigate } from "react-router-dom";
import ForgotPasswordPopup from "./ForgotPasswordPopup";
import "./UserLogin.css";

export default function UserLogin() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [images, setImages] = useState<{ itemImageSrc: string }[]>([]);
    const [showForgot, setShowForgot] = useState(false);
    const toast = useRef<any>(null);
    const navigate = useNavigate();
    const [passwordVisible, setPasswordVisible] = useState(false);

    useEffect(() => {
        // load images (PhotoService should return Promise<{ itemImageSrc: string }[]>)
        PhotoService.getImages()
            .then((data) => setImages((d) => [...(data || []), ...(data || [])]))
            .catch(() => setImages([]));
    }, []);

    const handleLogin = () => {
        if (!username.trim() || !password) {
            toast.current?.show({
                severity: "warn",
                summary: "Validation",
                detail: "Please enter both Username and Password",
                life: 3000,
            });
            return;
        }

        // simulate auth success - replace with real API call
        toast.current?.show({
            severity: "success",
            summary: "Login Successful",
            detail: `Welcome ${username}!`,
            life: 2000,
        });

        // navigate after toast clears (keeps UX smooth)
        setTimeout(() => navigate("/Home"), 900);
    };

    return (
        <div className="userlogin-root">
            <Toast ref={toast} />

            <div className="login-wrapper">
                <aside className="left-panel" aria-hidden={false}>
                    <div className="brand">Human Resource Management System</div>
                    <div className="slideshow" aria-hidden>
                        {images.length === 0 ? (
                            <div className="placeholder">Loading images...</div>
                        ) : (
                            images.map((img, idx) => (
                                <div
                                    key={`bg-${idx}`}
                                    className={`slide ${idx % 2 === 0 ? "fade" : "fade slow"}`}
                                    style={{ backgroundImage: `url(${img.itemImageSrc})` }}
                                />
                            ))
                        )}
                    </div>
                    <div className="slogan">People first · Performance always.</div>
                </aside>

                <main className="card-panel">
                    <div className="login-card">
                        <h1 className="card-title">Welcome To HRMS</h1>

                        <div className="field">

                            <InputText
                                id="username"
                                value={username}
                                className="w-12rem"
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
                                placeholder="Username"
                            />


                        </div>


                        <div className="p-inputgroup">

                            <InputText
                                id="password"
                                type={passwordVisible ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password"
                            />


                            <Button
                                icon={passwordVisible ? "pi pi-eye-slash" : "pi pi-eye"}
                                onClick={() => setPasswordVisible((prev) => !prev)}
                                className="p-button-text"
                                type="button"
                            />
                        </div>

                        <div className="actions">
                            <Button label="Login" icon="pi pi-sign-in" onClick={handleLogin} className="login-btn" />
                            <button className="link-btn" onClick={() => setShowForgot(true)}>
                                Forgot Password?
                            </button>
                        </div>

                        <div className="register">
                            Don’t have an account? <a href="/UserReg">Create one</a>
                        </div>

                        {showForgot && <ForgotPasswordPopup onClose={() => setShowForgot(false)} />}
                    </div>
                </main>
            </div>
        </div>
    );
}

/* ---------- UserLogin.css ----------
Save this portion as UserLogin.css next to your component.
You can copy/paste, or adapt styles into your existing stylesheet.

.
/* responsive */



