// components/Header.tsx
import { Mail, Phone, Users } from "lucide-react"; // Removed Menu
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="bg-background text-foreground py-4 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="./images/logo.svg"
            alt="rifa-logo"
            width={220}
            height={220}
          />
        </div>

        {/* Contact Info & Nav */}
        <div className="flex flex-col items-end gap-3 text-sm">
          {/* Contact Icons */}
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>office@rifha.org</span>
            </div>
            {/* Vertical divider - only on md+ */}
            <div className="hidden md:block w-px bg-muted-foreground/30" />
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+91 809-778-1851</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex gap-6 text-sm font-medium">
            <Link href="/" className="hover:text-primary transition">
              Home
            </Link>
            <Link href="/about" class-klasse="hover:text-primary transition">
              About
            </Link>
            <Link href="/services" className="hover:text-primary transition">
              Services
            </Link>
            <Link href="/newsandevents" className="hover:text-primary transition">
              News & Events
            </Link>
            <Link href="/InitiativesandPrograms" className="hover:text-primary transition">
              Initiatives & Programs
            </Link>
            <Link href="/ourleadership" className="hover:text-primary transition">
              Our Leadership
            </Link>
            <Link href="/contactsus" className="hover:text-primary transition">
              Contacts Us
            </Link>

            <Button>
                <Users/>
                Memeber | Login
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}