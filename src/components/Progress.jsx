
export default function ProgressBar({ currentStep }) {
  const steps = [
    "Parent Information",
    "Child's Information",
    "Care Giver"
  ];

  const percent = (currentStep / steps.length) * 100;

  return (
    <div className="w-full mb-6 relative">
      <div className="h-2 w-full bg-gray-200 rounded-full relative">
        <div
          className="h-full bg-red-600 rounded-full transition-all duration-300"
          style={{ width: `${percent}%` }}
        ></div>

        <div className="absolute top-full left-0 right-0 flex justify-between mt-1 px-0">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center w-1/3">
              <span
                className={`mt-1 text-sm text-center ${
                  currentStep - 1 >= index ? "text-red-600 font-medium" : "text-gray-500"
                }`}
              >
                {step}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


