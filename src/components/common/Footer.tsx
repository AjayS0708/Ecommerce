
import { Logo } from "@/components/icons/Logo";
import { Github, Twitter, Dribbble } from "lucide-react";
import Link from "next/link";

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Dribbble, href: "#", label: "Dribbble" },
];

const footerLinks = [
    { title: "Products", href: "/products" },
    { title: "About Us", href: "/about" },
    { title: "Contact", href: "/contact" },
    { title: "Terms of Service", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
             <Link href="/" className="flex items-center gap-2">
                <Logo className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold font-headline text-foreground">ShopStack</span>
            </Link>
            <p className="max-w-xs">Your one-stop shop for everything stylish and modern.</p>
          </div>
          <div className="md:justify-self-center">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.map(link => (
                <li key={link.title}>
                  <Link href={link.href} className="hover:text-primary transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:justify-self-end">
            <h3 className="font-semibold text-foreground">Follow Us</h3>
            <div className="mt-4 flex space-x-4">
                {socialLinks.map((link) => (
                    <Link key={link.label} href={link.href} className="hover:text-primary transition-colors" aria-label={link.label}>
                        <link.icon className="h-6 w-6" />
                    </Link>
                ))}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} ShopStack. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
