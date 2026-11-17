import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import { MessageSquareHeart, Sparkles, ArrowRight, HeartHandshake, CalendarCheck } from "lucide-react";
import { seasonalHighlights, fullMenu } from "../../data/menuData";
import "./Home.css";

export default function Home({ onOpenInquiry }) {
  const navigate = useNavigate();


  const featuredSeasonal = seasonalHighlights.slice(0, 4);

  return (
    <div className="home-container">

      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tagline">
            <Sparkles size={16} /> Handcrafted Cottage Bakery
          </span>
          <h1 className="hero-title">Home-Baked Treats, Made Just for Your Moments</h1>
          <p className="hero-subtitle">
            From gourmet cinnamon rolls to custom celebratory treats, everything is freshly 
            baked to order right here in Mississippi under local Cottage Food traditions.
          </p>
          <div className="hero-actions">
            <Button 
              variant="contained" 
              onClick={onOpenInquiry}
              className="btn-hero-primary"
              startIcon={<MessageSquareHeart size={20} />}
            >
              Request a Custom Order
            </Button>
            <Button 
              variant="outlined" 
              onClick={() => navigate('/menu')}
              className="btn-hero-secondary"
              endIcon={<ArrowRight size={18} />}
            >
              Explore The Full Menu
            </Button>
          </div>
        </div>
      </section>


      <section className="seasonal-section">
        <div className="section-header">
          <span className="section-badge">Limited Time Favorites</span>
          <h2>Seasonal Items</h2>
          <p>Fresh autumn & holiday flavors baked with cozy warm spices and seasonal fruit.</p>
        </div>

        <div className="seasonal-grid">
          {featuredSeasonal.map((item) => (
            <div key={item.id} className="seasonal-card">
              {item.image && (
                <div className="seasonal-card-img-wrapper">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="seasonal-card-img" 
                    loading="lazy" 
                  />
                </div>
              )}
              <div className="seasonal-card-body">
                <div className="card-meta-row">
                  <span className="card-category">{item.category}</span>
                  <span className="card-badge">{item.badge}</span>
                </div>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button 
                className="card-inquire-link"
                onClick={onOpenInquiry}
              >
                Inquire About This Item →
              </button>
            </div>
          ))}
        </div>

        <div className="seasonal-footer-action">
          <Button 
            variant="contained"
            onClick={() => navigate('/menu#seasonal')}
            className="btn-view-seasonal-menu"
            endIcon={<ArrowRight size={18} />}
          >
            View Seasonal Menu & Full List
          </Button>
        </div>
      </section>


      <section className="how-it-works-section">
        <div className="section-header">
          <h2>How Ordering Works</h2>
          <p>Simple, personalized orders baked fresh for local pick-up.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-icon">
              <MessageSquareHeart size={28} />
            </div>
            <h3>1. Submit an Inquiry</h3>
            <p>Tell me about your event, date, treat ideas, or custom flavor preferences.</p>
          </div>

          <div className="step-card">
            <div className="step-icon">
              <CalendarCheck size={28} />
            </div>
            <h3>2. Confirm Details</h3>
            <p>I'll reach out directly to finalize quantities, flavor choices, and schedule your date.</p>
          </div>

          <div className="step-card">
            <div className="step-icon">
              <HeartHandshake size={28} />
            </div>
            <h3>3. Fresh Local Pick-Up</h3>
            <p>Your treats are prepared fresh for your scheduled pickup day, ready to enjoy!</p>
          </div>
        </div>
      </section>
    </div>
  );
}