import { Logo } from "./Logo";
import Image from "next/image";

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
        fontFamily: "Arial, sans-serif",
      }}
      className="bg-white text-gray-800 flex flex-col p-12 relative overflow-hidden"
    >
      {/* Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center -z-0">
          <svg width="600" height="600" viewBox="0 0 200 200" className="text-gray-100 opacity-80">
            <path fill="currentColor" d="M 100, 10 L 10, 190 L 190, 190 Z" transform="rotate(15 100 100)" />
          </svg>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <header className="flex justify-between items-start">
          <Logo />
          <div className="text-center">
            <Image
              src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://example.com"
              alt="QR Code for verification"
              width={100}
              height={100}
            />
            <p className="text-xs mt-1">Scan to verify</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow flex flex-col items-center justify-center text-center -mt-8">
          <h2 className="text-3xl font-bold tracking-widest text-gray-700">
            CERTIFICATE OF COMPLETION
          </h2>
          <p className="mt-8 text-lg">This certifies that</p>
          <h1 className="text-5xl font-bold my-4 text-gray-900">
            {studentName}
          </h1>
          <p className="max-w-md text-lg">
            has successfully completed the Kalam Dream Labs HTML quiz and is hereby declared a
          </p>
          <h3 className="text-3xl font-bold mt-4 text-gray-800">
            Certified HTML Developer
          </h3>
          <p className="mt-2 text-md text-gray-600">
            with fundamental knowledge of web development using HTML5.
          </p>
        </main>

        {/* Footer */}
        <footer className="relative flex justify-between items-end">
          <div className="text-xs text-gray-500">
            <p>Verify completion at:</p>
            <p>https://verify.kalamdreamlabs.com/12345</p>
          </div>
          <div className="text-center">
              <p className="text-sm">Issued {date}</p>
          </div>
          <div className="text-center">
            <p style={{fontFamily: "'Brush Script MT', cursive"}} className="text-3xl">Signature</p>
            <div className="w-48 h-px bg-gray-400 mt-[-5px]" />
            <p className="text-sm mt-1">Kalam Dream Labs</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
