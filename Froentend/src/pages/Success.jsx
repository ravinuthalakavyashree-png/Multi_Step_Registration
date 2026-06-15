import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useRegistration } from "../context/RegistrationContext";

function Success() {
  let navigate = useNavigate();
  let reg = useRegistration();
  let particles = Array.from({ length: 28 }, (_, index) => index + 1);
  let fireworks = Array.from({ length: 3 }, (_, index) => index + 1);

  function openDashboard() {
    reg.login({
      firstName: reg.data.firstName || "Registered",
      lastName: reg.data.lastName || "User",
      email: reg.data.email || "registered@example.com",
      role: "User",
    });
    reg.resetWorkflow();
    navigate("/dashboard");
  }

  useEffect(() => {
    let timer = setTimeout(openDashboard, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="success-stage">
      <div className="celebration-layer" aria-hidden="true">
        {fireworks.map((item) => (
          <div key={item} className={`firework firework-${item}`}>
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        ))}

        {particles.map((item) => (
          <span key={item} className={`confetti confetti-${item}`} />
        ))}
      </div>

      <div className="success-card">
        <div className="success-checkmark">
          <span>✓</span>
        </div>
        <h2>Registered Successfully</h2>
        <p>Your registration is complete and ready to continue.</p>
        <button type="button" onClick={openDashboard}>
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}

export default Success;
