import { useState } from "react";
import RegistrationStepper from "../../components/forms/RegistrationStepper";

export default function Register() {
  const steps = [
    "Personal Details",
    "Address Details",
    "Identity Proof",
    "Confirmation",
  ];

  const [currentStep, setCurrentStep] = useState(0);

  const [formData, setFormData] = useState({
    // Step 1
    fullName: "",
    mobile: "",
    email: "",

    // Step 2
    state: "",
    district: "",
    village: "",

    // Step 3
    aadhaar: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function nextStep() {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  }

  function prevStep() {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Registration Data:", formData);

    alert("Registration submitted successfully!");
  }

  return (
    <div className="w-full max-w-4xl bg-white dark:bg-slate-900 rounded-xl shadow-2xl p-8 md:p-12 space-y-10">

      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Register for Village ID
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Complete the steps below to create your Smart Village account
        </p>
      </div>

      {/* Stepper */}
      <RegistrationStepper
        steps={steps}
        currentStep={currentStep}
      />

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-8">

        {/* STEP 1: Personal Details */}
        {currentStep === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              required
              className="h-12 rounded-lg border px-4"
            />

            <input
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Mobile Number"
              required
              className="h-12 rounded-lg border px-4"
            />

            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="h-12 rounded-lg border px-4 md:col-span-2"
            />
          </div>
        )}

        {/* STEP 2: Address */}
        {currentStep === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <input
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="State"
              required
              className="h-12 rounded-lg border px-4"
            />
            <input
              name="district"
              value={formData.district}
              onChange={handleChange}
              placeholder="District"
              required
              className="h-12 rounded-lg border px-4"
            />
            <input
              name="village"
              value={formData.village}
              onChange={handleChange}
              placeholder="Village"
              required
              className="h-12 rounded-lg border px-4"
            />
          </div>
        )}

        {/* STEP 3: Identity */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <input
              name="aadhaar"
              value={formData.aadhaar}
              onChange={handleChange}
              placeholder="Aadhaar Number"
              required
              className="h-12 rounded-lg border px-4 w-full"
            />
            <p className="text-xs text-slate-500">
              Your Aadhaar is used only for identity verification.
            </p>
          </div>
        )}

        {/* STEP 4: Confirmation */}
        {currentStep === 3 && (
          <div className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
            <p><strong>Name:</strong> {formData.fullName}</p>
            <p><strong>Mobile:</strong> {formData.mobile}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Village:</strong> {formData.village}</p>
            <p className="text-green-600 font-semibold">
              Please verify your details before submission.
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-6">
          <button
            type="button"
            onClick={prevStep}
            disabled={currentStep === 0}
            className="px-6 py-2 rounded-lg border disabled:opacity-40"
          >
            Back
          </button>

          {currentStep < steps.length - 1 ? (
            <button
              type="button"
              onClick={nextStep}
              className="px-6 py-3 rounded-lg bg-primary text-white font-bold hover:bg-primary/90"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-primary text-white font-bold hover:bg-primary/90"
            >
              Submit Registration
            </button>
          )}
        </div>
      </form>

      {/* Footer Link */}
      <p className="text-center text-sm text-slate-500">
        Already registered?
        <a
          href="/"
          className="text-primary font-bold hover:underline ml-1"
        >
          Sign in here
        </a>
      </p>
    </div>
  );
}
