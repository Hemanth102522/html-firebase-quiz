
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
        fontFamily: "serif",
      }}
      className="bg-background text-foreground p-10 flex flex-col justify-between border-4 border-primary"
    >
      <div className="flex justify-between items-center">
        <Logo />
        <div className="text-right">
          <p className="font-bold text-lg">Certificate of Completion</p>
          <p className="text-sm text-muted-foreground">Issued on: {date}</p>
        </div>
      </div>

      <div className="text-center">
        <p className="text-2xl mb-4">This is to certify that</p>
        <h1
          style={{ fontFamily: "'Brush Script MT', cursive" }}
          className="text-6xl font-bold text-primary mb-6"
        >
          {studentName}
        </h1>
        <p className="text-2xl">
          has successfully completed the
        </p>
        <p className="text-3xl font-semibold mt-2">
          Web Development Fundamentals Quiz
        </p>
      </div>

      <div className="flex justify-between items-end text-sm">
        <div>
          <div className="w-48 h-0.5 bg-foreground my-2" />
          <p className="font-semibold">Instructor Signature</p>
          <p className="text-muted-foreground">Kalam Dream Labs</p>
        </div>
        <div className="text-right">
           <p className="font-semibold">Kalam Dream Labs</p>
           <p className="text-muted-foreground text-xs">An Initiative for Skilling India</p>
        </div>
      </div>
    </div>
  );
}

    