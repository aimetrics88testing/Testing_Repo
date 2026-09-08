import { useState } from 'react';
import './Profile.css';

export default function Profile() {
  const [fullName, setFullName] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');

  const saveProfile = (e) => {
    e.preventDefault();

    setMessage('Profile saved for this session.');
  };

  return (
    <section className="page-block profile-page">
      <header className="section-head">
        <h1>Profile Settings</h1>
        <p>Update and review your personal information.</p>
      </header>

      <form className="profile-form" onSubmit={saveProfile}>
        <div className="field-group">
          <label htmlFor="fullname">Full Name</label>
          <input
            id="fullname"
            type="text"
            value={fullName}
            placeholder="Aanya Sharma"
            onChange={(e) => {
              setFullName(e.target.value);
              setMessage('');
            }}
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            value={emailAddress}
            placeholder="aanya@email.com"
            onChange={(e) => {
              setEmailAddress(e.target.value);
              setMessage('');
            }}
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="phone">Mobile Number</label>
          <input
            id="phone"
            type="tel"
            value={phoneNumber}
            placeholder="+91 98xxx xxxxx"
            onChange={(e) => {
              setPhoneNumber(e.target.value);
              setMessage('');
            }}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Update Profile
        </button>

        {message && <p className="save-note">{message}</p>}
      </form>
    </section>
  );
}