export default function Icon({ id, label, className, onClick }) {
    return (
      <div className={`icon ${className}`} onClick={onClick}>
        <div className="icon-image"></div>
        <div className="icon-label">{label}</div>
      </div>
    )
  }