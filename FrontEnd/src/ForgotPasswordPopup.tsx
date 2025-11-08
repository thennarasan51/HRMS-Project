import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TestDrivePopup.css";

interface ForgotPasswordPopupProps {
  onClose: () => void;
}

const ForgotPasswordPopup: React.FC<ForgotPasswordPopupProps> = ({ onClose }) => {
  const [stage, setStage] = useState<'info' | 'otp' | 'reset'>('info');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const navigate = useNavigate();

  // ------------------- SEND OTP -------------------
  const handleInfoSubmit = async () => {
    if (!name.trim()) {
      alert('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }
    if (!/^\d{10}$/.test(mobile)) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    try {
      setLoading(true);

      // Simulate API call
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, mobile }),
      });

      if (!response.ok) throw new Error("Failed to send OTP");

      // Generate fake OTP locally
      const mockOtp = Math.floor(1000 + Math.random() * 9000).toString();
      setGeneratedOtp(mockOtp);

      setStage("otp");
      alert(`✅ OTP sent to ${email} (mock OTP: ${mockOtp})`);
    } catch (error) {
      console.error(error);
      alert("❌ Failed to send OTP. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // ------------------- VERIFY OTP -------------------
  const handleOtpSubmit = () => {
    if (!/^\d{4}$/.test(otp)) {
      alert("Please enter a valid 4-digit OTP.");
      return;
    }

    if (otp !== generatedOtp) {
      alert("❌ Invalid OTP. Please try again.");
      return;
    }

    alert("✅ OTP verified successfully!");
    setStage("reset"); // Go to password reset stage
  };

  // ------------------- RESET PASSWORD -------------------
  const handlePasswordReset = async () => {
    if (!newPassword.trim() || !confirmPassword.trim()) {
      alert("Please enter both password fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);
      // Simulate backend password reset API call
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword }),
      });

      if (!response.ok) throw new Error("Failed to reset password");

      alert("✅ Password reset successfully!");
      navigate("/UserLogin");
      onClose();
    } catch (error) {
      console.error(error);
      alert("❌ Failed to reset password. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // ------------------- CANCEL -------------------
  const handleCancel = () => {
    onClose();
    navigate("/UserLogin");
  };

  return (
    <div className="modal-overlay" onClick={handleCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Stage 1: Info */}
        {stage === "info" && (
          <>
            <h3>Enter The Details</h3>

            <input
              type="text"
              placeholder="UserName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="modal-input"
            />

            <input
              type="email"
              placeholder="Registered Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="modal-input"
            />

            <input
              type="tel"
              placeholder="Mobile Number"
              value={mobile}
              maxLength={10}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
              className="modal-input"
            />

            <div className="modal-btn-group">
              <button
                onClick={handleInfoSubmit}
                className="modal-button primary"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send OTP"}
              </button>
              <button onClick={handleCancel} className="modal-button secondary">
                Cancel
              </button>
            </div>
          </>
        )}

        {/* Stage 2: OTP */}
        {stage === "otp" && (
          <>
            <h3>Enter OTP</h3>

            <input
              type="text"
              placeholder="4-digit OTP"
              value={otp}
              maxLength={4}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              className="modal-input"
            />

            <div className="modal-btn-group">
              <button
                onClick={handleOtpSubmit}
                className="modal-button primary"
                disabled={loading}
              >
                Verify OTP
              </button>
              <button onClick={handleCancel} className="modal-button secondary">
                Cancel
              </button>
            </div>
          </>
        )}

        {/* Stage 3: Reset Password */}
        {stage === "reset" && (
          <>
            <h3>Reset Password</h3>

            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="modal-input"
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="modal-input"
            />

            <div className="modal-btn-group">
              <button
                onClick={handlePasswordReset}
                className="modal-button primary"
                disabled={loading}
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>
              <button onClick={handleCancel} className="modal-button secondary">
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordPopup;
