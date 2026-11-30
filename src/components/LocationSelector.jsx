import { Check, ChevronDown, MapPin, X } from "lucide-react";
import { useState } from "react";
import { usePickupLocation } from "../context/PickupContext.jsx";

export default function LocationSelector() {
  const { pickupLocation, setPickupLocation } = usePickupLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(pickupLocation);

  const openEditor = () => {
    setDraft(pickupLocation);
    setIsEditing(true);
  };

  const saveLocation = (event) => {
    event.preventDefault();
    const location = draft.trim();
    if (!location) return;
    setPickupLocation(location);
    setIsEditing(false);
  };

  return (
    <div className={`location-selector${isEditing ? " is-editing" : ""}`}>
      <span className="location-pin"><MapPin size={18} /></span>
      {isEditing ? (
        <form className="location-edit" onSubmit={saveLocation}>
          <label htmlFor="pickup-location">Your pickup area</label>
          <input
            id="pickup-location"
            autoFocus
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Enter a neighbourhood"
          />
          <button type="submit" className="location-save" disabled={!draft.trim()} aria-label="Save pickup area">
            <Check size={17} />
          </button>
          <button type="button" className="location-cancel" onClick={() => setIsEditing(false)} aria-label="Cancel location edit">
            <X size={17} />
          </button>
        </form>
      ) : (
        <button type="button" className="location-current" onClick={openEditor} aria-label={`Change pickup area, currently ${pickupLocation}`}>
          <span><small>PICKUP NEAR</small><strong>{pickupLocation}</strong></span>
          <ChevronDown size={17} />
        </button>
      )}
    </div>
  );
}
