import React from 'react';
import './Contact.css';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('SECURE TRANSMISSION SUCCESSFUL! Node connection established.');
  };

  return (
    <section id="contact" className="contact-section">
      {/* Background Text */}
      <div className="contact-bg-text">CONTACT<br/>US</div>

      <div className="contact-container">
        <div className="telemetry-tag" style={{ marginBottom: '25px', alignSelf: 'center' }}>
          <span className="telemetry-dot"></span>
          <span>SECURE_UPLINK://COMM_TERMINAL</span>
        </div>

        <h1 className="contact-headline reveal" style={{ transitionDelay: '0.1s' }}>Secure Transmission</h1>
        
        <p className="contact-subheadline reveal" style={{ transitionDelay: '0.2s' }}>
          Establish an encrypted quantum link for strategic collaborations, neural system integrations, or customized software deployment requests.
        </p>

        <form className="contact-form reveal" style={{ transitionDelay: '0.3s' }} onSubmit={handleSubmit}>
          {/* Cyber accents for form block */}
          <div className="card-bracket bracket-tl"></div>
          <div className="card-bracket bracket-tr"></div>
          <div className="card-bracket bracket-bl"></div>
          <div className="card-bracket bracket-br"></div>
          
          <div className="input-group">
            <span className="input-hud-tag monospace">UPLINK_USER:</span>
            <input type="text" placeholder="Enter Full Name..." required />
          </div>
          <div className="input-group">
            <span className="input-hud-tag monospace">UPLINK_ADDR:</span>
            <input type="email" placeholder="Enter Secure Email Address..." required />
          </div>
          <div className="input-group">
            <span className="input-hud-tag monospace">PACKET_PAYLOAD:</span>
            <textarea rows="5" placeholder="Enter Transmission Message Payload..." required></textarea>
          </div>
          
          <button type="submit" className="submit-btn monospace">
            TRANSMIT_SECURE_PAYLOAD
          </button>
        </form>

        {/* Real-time system log footer */}
        <div className="uplink-status-footer monospace reveal" style={{ transitionDelay: '0.4s' }}>
          <div className="status-item">
            <span className="dot dot-green"></span>
            <span>SECURE_LINK: ONLINE</span>
          </div>
          <div className="status-item">
            <span>PACKET_ENCRYPT: AES-256</span>
          </div>
          <div className="status-item">
            <span>UPLINK_DELAY: 12ms</span>
          </div>
        </div>

        <div className="social-links reveal" style={{ transitionDelay: '0.5s' }}>
          <a href="#" aria-label="GitHub" className="social-icon github">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          </a>
          <a href="#" aria-label="LinkedIn" className="social-icon linkedin">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          <a href="#" aria-label="Instagram" className="social-icon instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="#" aria-label="Twitter" className="social-icon twitter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.2-17.4 12.5 0 0 3.5-.3 4.5-2.5-3.1-1.2-3.8-3.1-3.8-3.1 1.8.2 3.4 0 3.4 0-4-1.1-4.8-4.7-4.8-4.7 1.2.5 2.5.5 2.5.5-3.7-2.5-3-6.5-3-6.5 2.2 2.8 5.6 4.6 9.6 5.1-.2-1.1-.1-2.2.4-3.1.8-1.5 2.3-2.3 3.9-2.2 1.6.1 3 1.2 3.5 2.7 1-.2 2.1-.6 3-1.1-.3 1.1-1.1 2.2-2.1 2.8 1-.1 2-.4 3-.7z"></path></svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
