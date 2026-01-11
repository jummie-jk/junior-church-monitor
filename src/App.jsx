import { useState } from "react";
import ProgressBar from "./components/progressBar";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import "./App.css"
import hodLogo from './images/cropped-HOD-logo-black-1-1-1.webp';

export default function App() {
  const [step, setStep] = useState(1);

  const next = () => setStep((prev) => prev + 1);
  const prev = () => setStep((prev) => prev - 1);

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#d6b4b4] p-6">
      <div className="w-full max-w-3xl bg-white shadow-lg p-8 rounded-xl">
        <div className="flex justify-center flex-col items-center mb-12">
          <div className="w-[100px] h-[100px] max-h-[120px]">
            <img src={hodLogo}  alt="HOD CHURCH"/>
          </div>
          <p className="mb-[9px] text-[30px] font-bold text-[#444]">Junior Church Monitor</p>
          <p className="text-[16px] font-normal">Dear Parent/Guardian, please do not register twice! To update your child's info reach out to the Tech Team via the link below: 
            <span>
              <a href="https://chat.whatsapp.com/BMuwF2ACLkdBTMxCLBB1pO"> WhatsApp Tech Team </a>
            </span></p>
        </div>

        {/* Progress Bar */}
        <ProgressBar currentStep={step} />

        {/* Form Body */}
        {step === 1 && <Step1 next={next} />}
        {step === 2 && <Step2 next={next} prev={prev} />}
        {step === 3 && <Step3 prev={prev} />}
      </div>
    </div>
  );
}

// export default function App() {
//   return (
//     <div className="p-10 bg-gray-200">
//       <h1 className="text-4xl font-bold text-red-700">
//         If this is RED, Tailwind is working
//       </h1>
//     </div>
//   );
// }


