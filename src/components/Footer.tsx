import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer>
      <div className="rrow">
        <div className="col-brand">
          <div className="footer-logo-row">
            <div className="logo-ring">
              <Image
                src="/assets/images/abioye logo.jpg"
                alt="Pa Sanni Abioye Family Crest"
                width={50}
                height={50}
              />
            </div>
            <div className="logo-text-block">
              <span className="logo-title">ABIOYE</span>
              <span className="logo-subtitle">SANNI DYNASTY</span>
            </div>
          </div>
          <p className="footer-desc">
            The Sanni Abioye Family traces its history to the Ajigbayin Family of
            Oke-Iremo, Ile-Ife. Spanning 16 primary branches and five generations
            across Nigeria and the international diaspora.
          </p>
          <div className="heritage-motto">
            OMO ALAAYE &bull; HISTORICAL FAMILY ARCHIVE
          </div>
        </div>

        <div className="col-contact">
          <h3>
            Secretariat Office
            <div className="footer-underline"></div>
          </h3>
          <p>
            Imperial and Conference Centre, Quarry Road,<br />
            Abeokuta, Ogun State, Nigeria.
          </p>
          <p className="email-id">
            <a href="mailto:pasanniabioye@gmail.com" style={{ color: "inherit", textDecoration: "none" }}>
              pasanniabioye@gmail.com
            </a>
          </p>
          <p style={{ color: "#ffffff", fontWeight: 600, marginTop: "8px" }}>
            +234 806 666 4643
          </p>
        </div>

        <div className="col-nav">
          <h3>
            Navigation
            <div className="footer-underline"></div>
          </h3>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/oriki">Oriki</Link>
            </li>
            <li>
              <Link href="/family">Family Tree</Link>
            </li>
            <li>
              <Link href="/gallery">Gallery</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="copyright">
        &copy; {new Date().getFullYear()} Sanni Abioye Family. All rights reserved.
      </p>
    </footer>
  );
}
