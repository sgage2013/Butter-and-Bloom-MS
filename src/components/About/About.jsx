import React from 'react';
import { Button } from '@mui/material';
import { MessageSquareHeart, Wheat, ShieldCheck, Heart, MapPin } from 'lucide-react';
import './About.css';

export default function About({ onOpenInquiry }) {
  return (
    <div className="about-page-container">

      <section className="about-hero">
        <span className="about-tagline">My Story & Kitchen</span>
        <h1>Baked From Scratch, Shared With Heart</h1>
        <p className="about-lead">
          Butter & Bloom Bakery is based in Copiah County, Mississippi and was born out of the love for baking for my family
          and bringing people together over simple, honest sweets.
        </p>
      </section>

      <section className="about-story-section">
        <div className="about-story-card">
          <h2>Why Butter & Bloom?</h2>
          <p>
            Every recipe on my menu starts the traditional way, with real butter, quality pantry staples, 
            and patience. Whether it's a pan of gooey cinnamon rolls on a Sunday morning, a batch 
            of custom-shaped sugar cookies for a birthday, or a classic Southern pecan pie for the 
            holidays, nothing here is mass-produced or pulled from a freezer.
          </p>
          <p>
            Because everything is baked small-batch and strictly to order, your treats come out of 
            the oven fresh just for your pickup date. Proudly serving customers across Jackson, Crystal Springs, Brookhaven,
            Flowood, Madison, and surrounding Central Mississippi communities.
          </p>
        </div>

        <div className="about-values-grid">
          <div className="value-item">
            <div className="value-icon">
              <Wheat size={24} />
            </div>
            <div>
              <h3>Scratch-Made Daily</h3>
              <p>Real butter, fresh fruit, and time-tested recipes. I never use boxed mixes or shortcuts.</p>
            </div>
          </div>

          <div className="value-item">
            <div className="value-icon">
              <Heart size={24} />
            </div>
            <div>
              <h3>Custom to Your Event</h3>
              <p>From flavor combinations to custom cookie shapes, we tailor orders to fit your celebration.</p>
            </div>
          </div>

          <div className="value-item">
            <div className="value-icon">
              <MapPin size={24} />
            </div>
            <div>
              <h3>Proudly Local</h3>
              <p>Home-baked right here in Mississippi for local community pickup.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cottage-law-section">
        <div className="cottage-law-card">
          <div className="cottage-law-header">
            <ShieldCheck size={28} className="cottage-icon" />
            <h2>Mississippi Cottage Food Kitchen</h2>
          </div>
          <p>
            Butter & Bloom Bakery operates in full compliance with <strong>Mississippi Cottage Food Law</strong>. 
            All items are prepared in a home kitchen that is not subject to state inspection, focusing 
            on shelf-stable baked goods crafted safely and transparently for our neighbors.
          </p>
          <p className="cottage-note">
            <em>
              Note on Allergens: Our kitchen handles common baking allergens including wheat, dairy, 
              eggs, soy, peanuts, and tree nuts. Please mention any allergies in your inquiry!
            </em>
          </p>
        </div>
      </section>


      <section className="about-cta-section">
        <h2>Ready to Plan Something Sweet?</h2>
        <p>Send over your event date and treat ideas, and I'll get your order on the calendar.</p>
        <Button
          variant="contained"
          onClick={onOpenInquiry}
          className="btn-about-inquiry"
          startIcon={<MessageSquareHeart size={18} />}
        >
          Send an Order Inquiry
        </Button>
      </section>
    </div>
  );
}