import Link from 'next/link';

const socialLinks = [
    { href: 'https://www.facebook.com/profile.php?id=61585343488735', src: '/img/FB.svg', alt: 'Facebook', size: 32 },
    { href: 'https://www.instagram.com/efv_framework/', src: '/img/Insta (1).svg', alt: 'Instagram', size: 32 },
    { href: 'https://www.linkedin.com/in/efv-framework/', src: '/img/Linkedin.svg', alt: 'LinkedIn', size: 32 },
    { href: 'https://www.threads.com/@efv_framework', src: '/img/Threads.svg', alt: 'Threads', size: 32 },
    { href: 'https://x.com/EfvFrame_work', src: '/img/x.png', alt: 'X (Twitter)', size: 32 },
    { href: 'https://www.youtube.com/@efv_framework', src: '/img/YT (1).svg', alt: 'YouTube', size: 32 },
    { href: 'https://in.pinterest.com/EFV_Framework/', src: '/img/pinterset.png', alt: 'Pinterest', size: 26 },
    { href: 'mailto:admin@uwo24.com', src: '/img/gmail.png', alt: 'Gmail', size: 26 },
];

export default function Footer() {
    return (
        <footer>
            <div className="container">
                <div className="footer-content">
                    {/* Explore Links */}
                    <div className="footer-links footer-explore">
                        <h4>Explore</h4>
                        <ul>
                            <li><Link href="/about">About EFV<sup>TM</sup></Link></li>
                            <li>
                                <a href="https://uwo-743928421487.asia-south1.run.app/index.html" target="_blank" rel="noopener noreferrer">
                                    About UWO<sup>TM</sup>
                                </a>
                            </li>
                            <li><Link href="/gallery">Gallery</Link></li>
                            <li><Link href="/terms">Terms &amp; Conditions</Link></li>
                            <li><Link href="/marketplace">Marketplace</Link></li>
                            <li><Link href="/feedback">Feedback</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Logo / Info */}
                    <div className="footer-info">
                        <div className="logo footer-logo">
                            <img src="/img/AISA.svg" alt="EFV Logo" />
                            <span>
                                EFV<sup>TM</sup>
                            </span>
                        </div>
                        <p>
                            World&apos;s first EFV<sup>TM</sup> system. Designed for better living.
                        </p>
                    </div>

                    {/* Connect / Social */}
                    <div className="footer-links footer-connect">
                        <h4>Connect</h4>
                        <div className="social-icons">
                            {socialLinks.map(({ href, src, alt, size }) => (
                                <a
                                    key={alt}
                                    href={href}
                                    className="social-icon-link"
                                    aria-label={alt}
                                    target={href.startsWith('mailto') ? undefined : '_blank'}
                                    rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                                >
                                    <img
                                        src={src}
                                        alt={alt}
                                        style={{
                                            width: size,
                                            height: size,
                                            transition: 'transform 0.3s ease, opacity 0.3s ease',
                                        }}
                                    />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    &copy; UWO<sup>TM</sup> &mdash; EFV<sup>TM</sup> is a UWO<sup>TM</sup> Innovation.
                </div>
            </div>
        </footer>
    );
}
