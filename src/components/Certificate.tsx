import { Award } from "lucide-react";
import { Logo } from "./Logo";

interface CertificateProps {
  studentName: string;
  date: string;
}

export function Certificate({ studentName, date }: CertificateProps) {
  return (
    <div
      style={{
        width: "1000px",
        height: "700px",
        fontFamily: "'Times New Roman', Times, serif",
      }}
      className="bg-[#f0f0f0] text-gray-800 flex flex-col"
    >
      <div className="relative h-48">
        <div className="absolute top-0 left-0 w-full h-full bg-primary" style={{ clipPath: 'ellipse(100% 55% at 40% 45%)' }}></div>
      </div>

      <div className="flex-grow flex">
        <div className="w-1/5 bg-primary relative">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center">
                <Award className="text-yellow-400 h-28 w-28" strokeWidth={1}/>
            </div>
        </div>

        <div className="w-4/5 p-12 flex flex-col justify-between items-center relative">
           {/* Diagonal texture lines */}
          <div className="absolute inset-0 bg-repeat bg-[length:10px_10px]" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='10' height='10' viewBox='0 0 10 10' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M-1 1l2-2' stroke='%23dddddd' stroke-width='0.5'/%3E%3Cpath d='M9 11l2-2' stroke='%23dddddd' stroke-width='0.5'/%3E%3C/svg%3E\")"}}></div>
          
          <div className="relative z-10 w-full">
            <div className="flex justify-end items-center mb-10">
              <div className="text-right">
                  <Logo />
              </div>
            </div>

            <div className="text-center">
              <p className="text-xl text-gray-600 tracking-wider">THIS IS TO CERTIFY THAT</p>
              <h1
                style={{ fontFamily: "'Brush Script MT', cursive" }}
                className="text-6xl font-bold my-4"
              >
                {studentName}
              </h1>
              <div className="w-64 h-px bg-yellow-500 mx-auto my-4" />
              <p className="text-xl text-gray-600">
                HAS SUCCESSFULLY COMPLETED THE
              </p>
              <p className="text-3xl font-semibold mt-2 tracking-wider">
                HTML Quiz
              </p>
            </div>
          </div>
          
          <div className="relative z-10 w-full mt-10">
            <div className="flex justify-between items-end text-sm">
              <div className="text-center">
                <p className="font-bold text-lg italic">Signature</p>
                <div className="w-40 h-px bg-gray-400 my-1" />
                <p className="font-semibold">Course Director</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-lg italic">Signature</p>
                <div className="w-40 h-px bg-gray-400 my-1" />
                <p className="font-semibold">Head of Training</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-lg italic">Signature</p>
                <div className="w-40 h-px bg-gray-400 my-1" />
                <p className="font-semibold">Course Mentor</p>
              </div>
            </div>
             <p className="text-center text-xs text-gray-500 mt-4">Issued on: {date}</p>
          </div>
        </div>
      </div>
      
       <div className="absolute top-10 left-10 text-white">
          <h2 className="text-4xl font-bold tracking-wider">CERTIFICATE</h2>
          <p className="text-xl tracking-wide">OF COMPLETION</p>
      </div>

    </div>
  );
}