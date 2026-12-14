import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

const STORAGE_KEY = "contacts";

// Contacts affichés au tout premier lancement (si localStorage est vide)
const defaultContacts = [
  {
    id: 1,
    fullName: "Amina Diallo",
    email: "amina.diallo@email.com",
    phoneNumber: "+221 77 123 45 67",
    image: "",
  },
  {
    id: 2,
    fullName: "Karim Benali",
    email: "karim.benali@email.com",
    phoneNumber: "+212 6 12 34 56 78",
    image: "",
  },
  {
    id: 3,
    fullName: "Sophie Martin",
    email: "sophie.martin@email.com",
    phoneNumber: "+33 6 12 34 56 78",
    image: "",
  },
];

function App() {
  const [contacts, setContacts] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc"); // "asc" = A–Z, "desc" = Z–A
  const [contactToEdit, setContactToEdit] = useState(null);

  // 1) Charger les contacts depuis localStorage au démarrage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      setContacts(saved ? JSON.parse(saved) : defaultContacts);
    } catch (error) {
      setContacts(defaultContacts);
    }
    setLoaded(true);
  }, []);

  // 2) Sauvegarder à chaque changement (après le chargement initial)
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    }
  }, [contacts, loaded]);

  // Ajouter ou modifier
  const handleSubmit = (contactData) => {
    if (contactToEdit) {
      setContacts(
        contacts.map((c) =>
          c.id === contactToEdit.id ? { ...c, ...contactData } : c
        )
      );
      setContactToEdit(null);
    } else {
      setContacts([...contacts, { ...contactData, id: Date.now() }]);
    }
  };

  // Supprimer
  const handleDelete = (id) => {
    setContacts(contacts.filter((c) => c.id !== id));
    if (contactToEdit && contactToEdit.id === id) setContactToEdit(null);
  };

  // Recherche par nom complet, puis tri A–Z / Z–A
  const displayedContacts = contacts
    .filter((c) => c.fullName.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sortOrder === "asc"
        ? a.fullName.localeCompare(b.fullName)
        : b.fullName.localeCompare(a.fullName)
    );

  return (
    <div className="app">
      <h1 className="app-title">📇 Mes contacts</h1>

      <ContactForm
        contactToEdit={contactToEdit}
        onSubmit={handleSubmit}
        onCancel={() => setContactToEdit(null)}
      />

      <SearchBar
        search={search}
        sortOrder={sortOrder}
        onSearchChange={setSearch}
        onSortChange={setSortOrder}
      />

      <ContactList
        contacts={displayedContacts}
        onEdit={setContactToEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
