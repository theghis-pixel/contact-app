import ContactCard from "./ContactCard";

function ContactList({ contacts, onEdit, onDelete }) {
  if (contacts.length === 0) {
    return <p className="empty">Aucun contact trouvé 📭</p>;
  }

  return (
    <div className="contact-grid">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ContactList;
