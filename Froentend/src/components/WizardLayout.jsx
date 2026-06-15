import { useRegistration } from "../context/RegistrationContext";

function StepIndicator({ current }) {
  let stepNames = ["Personal", "Contact", "Preferences", "Review", "Success"];
  let progress = ((current - 1) / (stepNames.length - 1)) * 100;

  return (
    <div className="step-indicator">
      <div className="steps-container">
        {stepNames.map((name, index) => {
          let stepNum = index + 1;
          let isDone = stepNum < current;
          let isCurrent = stepNum === current;
          let classNames = "step-circle";

          if (isDone) classNames += " completed";
          if (isCurrent) classNames += " active";

          return (
            <div key={name} className="step-wrapper">
              <div className={classNames}>{isDone ? "✓" : stepNum}</div>
              <div className="step-label">{name}</div>

              {index < stepNames.length - 1 && (
                <div className={`step-connector ${isDone ? "completed" : ""}`} />
              )}
            </div>
          );
        })}
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: progress + "%" }} />
      </div>
    </div>
  );
}

export function WizardLayout({ children }) {
  let reg = useRegistration();

  return (
    <div className="app-shell">
      <aside className="welcome-panel">
        <p>Welcome</p>
        <h1>Multi-Step Registration Workflow</h1>
        <h2>Wizard UI</h2>
      </aside>
      <div className="container">
        <StepIndicator current={reg.step} />
        {children}
      </div>
    </div>
  );
}
