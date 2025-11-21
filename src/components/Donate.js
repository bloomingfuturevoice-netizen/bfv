import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Donate = () => {
  const navigate = useNavigate();
  const [donationAmount, setDonationAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [donationFrequency, setDonationFrequency] = useState('one-time');
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleAmountSelect = (amount) => {
    setDonationAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e) => {
    setCustomAmount(e.target.value);
    setDonationAmount('');
  };

  const handleFrequencyChange = (frequency) => {
    setDonationFrequency(frequency);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDonorInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalAmount = customAmount || donationAmount;
    if (!finalAmount) {
      alert('Please select or enter a donation amount');
      return;
    }
    
    const frequencyText = {
      'one-time': 'One-time donation',
      'monthly': 'Monthly recurring donation',
      'yearly': 'Yearly recurring donation'
    }[donationFrequency];

    console.log('Donation submitted:', { 
      amount: finalAmount, 
      frequency: donationFrequency,
      ...donorInfo 
    });
    
    alert(`Thank you for your ${frequencyText.toLowerCase()} of ₹${finalAmount}! We will contact you for payment details.`);
    
    // Reset form
    setDonationAmount('');
    setCustomAmount('');
    setDonationFrequency('one-time');
    setDonorInfo({
      name: '',
      email: '',
      phone: '',
    });
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const getFrequencyDescription = () => {
    switch(donationFrequency) {
      case 'monthly':
        return 'Your donation will be automatically processed every month.';
      case 'yearly':
        return 'Your donation will be automatically processed every year.';
      default:
        return 'One-time contribution to support our cause.';
    }
  };

  return (
    <div className="donate-page">
      <section className="donate-hero">
        <div className="donate-hero-content">
          <h1>Support Our Cause</h1>
          <p>Your donation can transform lives and create lasting change in communities</p>
          <button onClick={handleBackToHome} className="back-home-btn">
            <i className="fas fa-arrow-left"></i> Back to Home
          </button>
        </div>
      </section>

      <section className="donate-content">
        <div className="container">
          {/* The informational sections have been removed. 
              The form container is now centered and widened using inline styles. */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="donate-form-container" style={{ maxWidth: '800px', width: '100%' }}>
              <h2>Make a Donation</h2>
              <form onSubmit={handleSubmit} className="donate-form">
                <div className="frequency-selection">
                  <h4><i className="fas fa-calendar-alt"></i> Donation Frequency</h4>
                  <div className="frequency-buttons">
                    <button
                      type="button"
                      className={`frequency-btn ${donationFrequency === 'one-time' ? 'selected' : ''}`}
                      onClick={() => handleFrequencyChange('one-time')}
                    >
                      <span className="frequency-icon"><i className="fas fa-bolt"></i></span>
                      One Time
                    </button>
                    <button
                      type="button"
                      className={`frequency-btn ${donationFrequency === 'monthly' ? 'selected' : ''}`}
                      onClick={() => handleFrequencyChange('monthly')}
                    >
                      <span className="frequency-icon"><i className="fas fa-calendar-check"></i></span>
                      Monthly
                    </button>
                    <button
                      type="button"
                      className={`frequency-btn ${donationFrequency === 'yearly' ? 'selected' : ''}`}
                      onClick={() => handleFrequencyChange('yearly')}
                    >
                      <span className="frequency-icon"><i className="fas fa-award"></i></span>
                      Yearly
                    </button>
                  </div>
                  <p className="frequency-description">{getFrequencyDescription()}</p>
                </div>

                <div className="amount-selection">
                  <h4><i className="fas fa-rupee-sign"></i> Select Amount (₹)</h4>
                  <div className="amount-buttons">
                    {[500, 1000, 2000, 5000, 10000, 25000].map(amount => (
                      <button
                        key={amount}
                        type="button"
                        className={`amount-btn ${donationAmount === amount.toString() ? 'selected' : ''}`}
                        onClick={() => handleAmountSelect(amount.toString())}
                      >
                        ₹{amount.toLocaleString()}
                      </button>
                    ))}
                  </div>
                  
                  <div className="custom-amount">
                    <label htmlFor="customAmount"><i className="fas fa-edit"></i> Or Enter Custom Amount (₹)</label>
                    <input
                      type="number"
                      id="customAmount"
                      value={customAmount}
                      onChange={handleCustomAmountChange}
                      placeholder="Enter amount"
                      min="100"
                    />
                  </div>
                </div>

                <div className="donor-info">
                  <h4><i className="fas fa-user-circle"></i> Your Information</h4>
                  <div className="form-group">
                    <label htmlFor="name"><i className="fas fa-user"></i> Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={donorInfo.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email"><i className="fas fa-envelope"></i> Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={donorInfo.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone"><i className="fas fa-phone"></i> Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={donorInfo.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                </div>

                <button type="submit" className="donate-submit-btn">
                  <i className="fas fa-heart"></i> {donationFrequency === 'one-time' ? 'Donate Now' : 
                   donationFrequency === 'monthly' ? 'Start Monthly Donation' : 
                   'Start Yearly Donation'}
                </button>

              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;