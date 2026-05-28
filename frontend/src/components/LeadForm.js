import React, { useState } from 'react';

const sourceOptions = ['Call', 'WhatsApp', 'Field'];

function LeadForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [source, setSource] = useState('Call');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setFormError('Name and phone are required.');
      return;
    }
    if (!/^[0-9+\-() ]{7,20}$/.test(phone.trim())) {
      setFormError('Enter a valid phone number.');
      return;
    }

    setFormError('');
    await onSubmit({ name: name.trim(), phone: phone.trim(), source });
    setName('');
    setPhone('');
    setSource('Call');
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2>Add New Lead</h2>
          <p>Quickly add a lead and start tracking the status.</p>
        </div>
      </div>
      <form className="form-card" onSubmit={handleSubmit}>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
        </label>

        <label>
          Phone
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Contact number" />
        </label>

        <label>
          Source
          <select value={source} onChange={(e) => setSource(e.target.value)}>
            {sourceOptions.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>

        {formError && <p className="form-error">{formError}</p>}

        <button type="submit" className="primary-button">
          Add Lead
        </button>
      </form>
    </div>
  );
}

export default LeadForm;
