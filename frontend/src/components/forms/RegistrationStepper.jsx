export default function RegistrationStepper({
  steps = [],
  currentStep = 0,
}) {
  return (
    <div className="w-full">
      {/* Progress Line */}
      <div className="relative flex items-center justify-between">
        {/* Background Line */}
        <div className="absolute top-5 left-0 w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-full" />

        {/* Active Line */}
        <div
          className="absolute top-5 left-0 h-1 bg-primary rounded-full transition-all duration-300"
          style={{
            width: `${(currentStep / (steps.length - 1)) * 100}%`,
          }}
        />

        {/* Steps */}
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isActive = index === currentStep;

          return (
            <div
              key={index}
              className="relative z-10 flex flex-col items-center w-full"
            >
              {/* Circle */}
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full font-bold transition-all
                  ${
                    isCompleted
                      ? "bg-primary text-white"
                      : isActive
                      ? "bg-white dark:bg-slate-900 border-2 border-primary text-primary"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-400"
                  }
                `}
              >
                {isCompleted ? (
                  <span className="material-symbols-outlined text-lg">
                    check
                  </span>
                ) : (
                  index + 1
                )}
              </div>

              {/* Label */}
              <p
                className={`mt-2 text-xs font-semibold text-center
                  ${
                    isActive || isCompleted
                      ? "text-slate-900 dark:text-white"
                      : "text-slate-400"
                  }
                `}
              >
                {step}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
