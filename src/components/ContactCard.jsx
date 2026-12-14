// Avatar de secours (initiales) si l'URL est vide ou ne marche pas
const fallbackAvatar = (fullName) => {
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#00c6ff"/><stop offset="1" stop-color="#0072ff"/>
    </linearGradient></defs>
    <rect width="200" height="200" fill="url(#g)"/>
    <text x="100" y="100" font-size="80" font-family="Arial" font-weight="bold"
      fill="#ffffff" text-anchor="middle" dominant-baseline="middle">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

function ContactCard({ contact, onEdit, onDelete }) {
  const { fullName, email, phoneNumber, image } = contact;

  return (
    <div className="contact-card">
      <img
        src={image || fallbackAvatar(fullName)}
        alt={fullName}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = fallbackAvatar(fullName);
        }}
      />
      <h5>{fullName}</h5>
      <p>✉️ {email}</p>
      <p>📞 {phoneNumber || "Non renseigné"}</p>
      <div className="d-flex gap-2 mt-3">
        <button className="btn btn-sm btn-info flex-fill" onClick={() => onEdit(contact)}>
          Modifier
        </button>
        <button className="btn btn-sm btn-danger flex-fill" onClick={() => onDelete(contact.id)}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default ContactCard;
