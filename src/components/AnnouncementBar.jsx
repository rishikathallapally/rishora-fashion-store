
import { ArrowRight, Sparkles } from "lucide-react";
import "./AnnouncementBar.css";

function AnnouncementBar() {
  return (
    <div className="announcement-bar" role="region" aria-label="Store announcement">
      <div className="announcement-bar__content">
        <Sparkles
          className="announcement-bar__icon"
          size={15}
          strokeWidth={1.3}
          aria-hidden="true"
        />
        <p className="announcement-bar__text">
          A Little Something Special — Free Shipping on Orders Above ₹2,000
        </p>
        <ArrowRight
          className="announcement-bar__icon"
          size={15}
          strokeWidth={1.4}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default AnnouncementBar;
