"use client";

export default function MapEmbed() {
  return (
    <div>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2427.0270703266!2d13.3888599!3d52.5319569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a851d5c3e01891%3A0x2e9bfdb2a0b87fb8!2sBerlin%20Mitte!5e0!3m2!1sen!2sde!4v1700000000000"
        style={{
          display: "block",
          width: "100%",
          height: "420px",
          border: "none",
          filter: "grayscale(30%) contrast(1.05)",
        }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="FORÊT Location"
      />
    </div>
  );
}
