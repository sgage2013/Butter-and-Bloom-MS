import React from "react";
import { Button } from "@mui/material";
import { MessageSquareHeart, Sparkles } from "lucide-react";
import { seasonalHighlights, fullMenu } from "../../data/menuData";
import "./Menu.css";

const categoryTitles = {
  cinnamonRolls: "Cinnamon Rolls",
  muffins: "Muffins",
  breads: "Sweet Breads & Loaves",
  specialtyBreads: "Specialty Breads & Rolls",
  bagels: "Scratch-Baked Bagels",
  cakePops: "Cake Pops",
  browniesAndBlondies: "Brownies & Blondies",
  cookies: "Cookies",
  pies: "Homestyle Pies",
  otherTreats: "Other Treats",
};

export default function Menu({ onOpenInquiry }) {
  return (
    <div className="menu-page-container">
      <header className="menu-header">
        <span className="menu-subtitle">Baked Fresh to Order</span>
        <h1>Bakery Menu</h1>
        <p>
          Everything is made from scratch in small batches under Mississippi
          Cottage Food Law. Don't see a specific flavor or treat you're craving?
          Reach out! Custom requests are always welcome!
        </p>
        <Button
          variant="contained"
          onClick={onOpenInquiry}
          className="btn-menu-inquiry"
          startIcon={<MessageSquareHeart size={18} />}
        >
          Questions?
        </Button>
      </header>

      <section id="seasonal" className="menu-seasonal-section">
        <div className="menu-section-heading">
          <span className="seasonal-pill">
            <Sparkles size={15} /> Limited Time
          </span>
          <h2>Seasonal & Holiday Specials</h2>
        </div>

        <div className="menu-seasonal-grid">
          {seasonalHighlights.map((item) => (
            <div key={item.id} className="menu-seasonal-card">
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
              <div className="menu-seasonal-card-body">
                <div className="seasonal-card-top">
                  <span className="seasonal-category-tag">{item.category}</span>
                  <span className="seasonal-badge-tag">{item.badge}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="full-menu-section">
        <div className="menu-categories-grid">
          {Object.entries(fullMenu).map(([categoryKey, items]) => (
            <div key={categoryKey} className="menu-category-card">
              <h2 className="category-title">
                {categoryTitles[categoryKey] || categoryKey}
              </h2>
              <ul className="menu-item-list">
                {items.map((item) => (
                  <li key={item.id} className="menu-item">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-description">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="menu-custom-callout">
        <h2>Have Something Else in Mind?</h2>
        <p>
          Planning a birthday, holiday gathering, or event? Tell me what you're
          looking for and we'll work together on flavors, quantities, and pickup
          details.
        </p>
        <Button
          variant="contained"
          onClick={onOpenInquiry}
          className="btn-menu-inquiry"
          startIcon={<MessageSquareHeart size={18} />}
        >
          Start a Custom Inquiry
        </Button>
      </section>
    </div>
  );
}
