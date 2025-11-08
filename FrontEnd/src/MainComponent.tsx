import React, { useState } from 'react';
import TestDrivePopup from './ForgotPasswordPopup';



const MainComponent: React.FC = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <button onClick={() => setShowPopup(true)}>Test Ride</button>
      {showPopup && <TestDrivePopup onClose={() => setShowPopup(false)} />}
    </>
  );
};

export default MainComponent;
