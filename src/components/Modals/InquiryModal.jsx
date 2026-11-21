import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  TextField,
  MenuItem,
  Button,
  Typography,
  IconButton,
} from "@mui/material";
import { X, Send, CheckCircle2 } from "lucide-react";
import "./InquiryModal.css";

export default function InquiryModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xnpddlob", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        alert(
          "Oops! Something went wrong sending your inquiry. Please try again.",
        );
      }
    } catch (error) {
      alert("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleReset}
      maxWidth="sm"
      fullWidth
      slotProps={{ paper: { className: "modal-paper" } }}
    >
      <div className="modal-close-wrapper">
        <IconButton onClick={handleReset} className="modal-close-button">
          <X size={20} />
        </IconButton>
      </div>
      <DialogContent className="modal-content-container">
        {submitted ? (
          <div className="modal-success-box">
            <CheckCircle2 size={52} className="icon-caramel" />
            <Typography
              variant="h4"
              className="heading-espresso modal-success-title"
            >
              Thank you for your inquiry!
            </Typography>
            <Typography className="modal-success-desc">
              Thank you for reaching out. We will get back to you as soon as
              possible.
            </Typography>
            <Button
              onClick={handleReset}
              variant="contained"
              className="btn-primary-submit"
            >
              Back to Home
            </Button>
          </div>
        ) : (
          <div>
            <div className="modal-header-box">
              <span className="script-accent">Let's Connect</span>
              <Typography variant="h4" className="heading-espresso">
                Custom Order Inquiry
              </Typography>
              <Typography variant="body2" className="modal-subtitle">
                Have a question or want to order some sweets? Fill out the form
                below and I'll get back to you as soon as I can!
              </Typography>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-grid-2">
                <TextField
                  label="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  fullWidth
                  size="small"
                />
                <TextField
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  fullWidth
                  size="small"
                />
              </div>

              <div className="form-grid-2">
                <TextField
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  fullWidth
                  size="small"
                />
              </div>

              <TextField
                label="Details / Questions (e.g., flavors, ingredients, questions about pickup)"
                name="message"
                value={formData.message}
                onChange={handleChange}
                multiline
                rows={4}
                required
                fullWidth
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                endIcon={<Send size={16} />}
                className="btn-primary-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Inquiry"}
              </Button>
            </form>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
