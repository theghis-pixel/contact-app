import { useState, useEffect } from "react";

const emptyForm = { fullName: "", email: "", phoneNumber: "", image: "" };

function ContactForm({ contactToEdit, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  // Préremplir le formulaire quand on choisit un contact à modifier
  useEffect(() => {
    if (contactToEdit) {
      setForm({
        fullName: contactToEdit.fullName,
        email: contactToEdit.email,
        phoneNumber: contactToEdit.phoneNumber,
        image: contactToEdit.image,
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [contactToEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Validation : nom complet et e-mail obligatoires
  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim()) {
      newErrors.fullName = "Le nom complet est obligatoire.";
    }
    if (!form.email.trim()) {
      newErrors.email = "L'e-mail est obligatoire.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      newErrors.email = "L'e-mail n'est pas valide.";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSubmit({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phoneNumber: form.phoneNumber.trim(),
      image: form.image.trim(),
    });
    setForm(emptyForm);
  };

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <h4>{contactToEdit ? "✏️ Modifier le contact" : "➕ Ajouter un contact"}</h4>
      <div className="row g-2">
        <div className="col-md-6">
          <input
            className={`form-control ${errors.fullName ? "is-invalid" : ""}`}
            name="fullName"
            placeholder="Nom complet"
            value={form.fullName}
            onChange={handleChange}
          />
          {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
        </div>
        <div className="col-md-6">
          <input
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            name="email"
            placeholder="E-mail"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
        </div>
        <div className="col-md-6">
          <input
            className="form-control"
            name="phoneNumber"
            placeholder="Numéro de téléphone"
            value={form.phoneNumber}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-6">
          <input
            className="form-control"
            name="image"
            placeholder="URL de l'image"
            value={form.image}
            onChange={handleChange}
          />
        </div>
      </div>
      <div className="mt-3 d-flex gap-2">
        <button type="submit" className="btn btn-info fw-bold">
          {contactToEdit ? "Enregistrer" : "Ajouter"}
        </button>
        {contactToEdit && (
          <button type="button" className="btn btn-outline-light" onClick={onCancel}>
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}

export default ContactForm;
