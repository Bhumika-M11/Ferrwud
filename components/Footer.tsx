import Link from 'next/link'; 
import { ArrowUpRight, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import Image from "next/image";
export default function Footer() 
{ return <footer className="footer">
    <div className="footer-top">
        <div className="footer-brand">
             <Link
      href="/"
      className="wordmark footer-mark"
      aria-label="Ferrwud home"
    >
      <Image
        src="/logo.png"
        alt="FERRWUD - Fusion by Design"
        width={80}
        height={80}
        priority
        className="logo-image"
      />
    </Link>
            <div className="socials"><a href="#socials" aria-label="Instagram placeholder">
                <Instagram size={17} /></a><a href="#socials" aria-label="Facebook placeholder">
                    <Facebook size={17} /></a><a href="#socials" aria-label="Youtube placeholder">
                        <Youtube size={17} /></a></div>
                        </div>
                        <div className="footer-col">
                            <h4>Explore</h4>
                            <Link href="/about">Our Story</Link>
                            <Link href="/projects">Projects</Link>
                            <Link href="/residences">Residences</Link>
                            <Link href="/commercial">Commercial</Link>
                            <Link href="/design-ideas">Design Ideas</Link></div>
                            <div className="footer-col">
                                <h4>Services</h4>
                                <Link href="/">All Services</Link>
                                <Link href="/">Residential Interiors</Link>
                                <Link href="/">Kitchen Design</Link>
                                <Link href="/">Commercial Interiors</Link>
                                <Link href="/">Space Planning</Link></div>
                                <div className="footer-contact">
                                    <span className="eyebrow">HAVE A SPACE IN MIND?</span>
                                    <h3>Let's make room<br />for something <em>beautiful.</em></h3>
                                    <Link className="text-link light-link" href="/start-a-project">Start a conversation <ArrowUpRight size={16} /></Link>
                                    </div></div>
                                    <div className="footer-bottom">
                                        <span>© {new Date().getFullYear()} FERRWUD · FUSION BY DESIGN</span>
                                        <div><Link href="/">Privacy</Link><Link href="/">Terms</Link>
                                        <span>Made with intention.</span></div></div>
        </footer> }
