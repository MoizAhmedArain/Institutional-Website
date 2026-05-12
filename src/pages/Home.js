import React from 'react';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero" style={{ padding: '100px 0', textAlign: 'center', backgroundColor: '#e0f7f8' }}>
        <div className="container fade-in">
          <h1>Welcome to Royal Grammar School</h1>
          <p className="mb-4">Empowering minds, shaping the future.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <a href="/apply" className="btn btn-primary btn-large">Apply Online</a>
            <a href="#academics" className="btn btn-outline btn-large">View Academics</a>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" style={{ padding: '80px 0' }}>
        <div className="container">
          <h2 className="text-center mb-4">About Us</h2>
          <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 400px' }}>
              <p><strong>Mission:</strong> To provide high-quality education...</p>
              <p><strong>Vision:</strong> A world where every student reaches their full potential...</p>
              <p><strong>Principal Message:</strong> Welcome to our esteemed institution...</p>
            </div>
            <div style={{ flex: '1 1 400px', backgroundColor: '#eee', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              Campus Image Placeholder
            </div>
          </div>
        </div>
      </section>

      {/* Academics Section */}
      <section id="academics" style={{ padding: '80px 0', backgroundColor: 'var(--neutral-gray)' }}>
        <div className="container">
          <h2 className="text-center mb-4">Academics</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {/* These would normally be Card components */}
            <div className="custom-card card-hover text-center">
              <h3>Early Years</h3>
              <p>Foundation of learning...</p>
              <button className="btn btn-primary mt-3">Read More</button>
            </div>
            <div className="custom-card card-hover text-center">
              <h3>Primary</h3>
              <p>Core development...</p>
              <button className="btn btn-primary mt-3">Read More</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
