import { useState } from "react";

const options = [ 1, 2, 3, 4,  5, 6, 7, 8, 9, 10, 15, 20];

export default function Filter() {
  const [selectedTime, setSelectedTime] = useState(null);
  const [open, setOpen] = useState(false);

  const handleSelect = (time) => {
    setSelectedTime(time);
    setOpen(false);
  };

  const handleClear = () => {
    setSelectedTime(null);
    setOpen(false);
  };

  return (
    <div className="dropdown-wrapper">
      <button className="dropdown-toggle" onClick={() => setOpen(!open)}>
        Max Cook Time
        <span className={`arrow ${open ? "up" : ""}`}>
          <img src="./images/icon-chevron-down.svg" alt="" />
        </span>
      </button>
      {open && (
        <div className="dropdown-menu">
          {options.map((time) => (
            <label key={time} className="dropdown-option">
              <input
                type="radio"
                name="cook-time"
                value={time}
                checked={selectedTime === time}
                onChange={() => handleSelect(time)}
              />
              {time} minute
            </label>
          ))}
          <div className="dropdown-clear" onClick={handleClear}>
            Delete
          </div>
        </div>
      )}
    </div>
  );
}
