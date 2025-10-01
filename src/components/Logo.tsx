import Link from "next/link";
import Image from "next/image";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Kalam Dream Labs Home">
      <Image 
        src="https://media.licdn.com/dms/image/v2/C510BAQGPriLihROTdw/company-logo_200_200/company-logo_200_200/0/1630627782261?e=2147483647&v=beta&t=ispZHDubHTtUfyxLwLr7R_GQZ80zyF-gw9gEYIbFw2k"
        alt="Kalam Dream Labs Logo"
        width={40}
        height={40}
        className="rounded-md"
      />
      <span className="text-xl font-headline text-primary leading-tight">
        <span className="font-bold">Kalam</span><br/><span className="font-bold">Dream Labs</span>
      </span>
    </Link>
  );
}
