import React, { useState, useEffect } from 'react';
import './App.css';
//l'URL de base de l'API backend, utilisée pour effectuer les requêtes HTTP depuis le frontend. Elle pointe vers le serveur backend qui écoute sur le port 4000.
const API = 'http://localhost:4000';
// Le composant principal de l'application CRM, qui gère l'état des contacts, le formulaire de création, le chargement et les erreurs. Il utilise les hooks useState et useEffect pour gérer les données et les interactions avec l'API backend.
function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', company: '', phone: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
//la fonction fetchContacts est utilisée pour récupérer la liste des contacts depuis l'API backend. Elle met à jour l'état de chargement et gère les erreurs éventuelles lors de la requête.
  const fetchContacts = () => {
    setLoading(true);
    fetch(`${API}/contact`)
 //FETCH API : la fonction fetch est utilisée pour effectuer une requête GET à l'endpoint /contact de l'API backend. Elle récupère les données au format JSON et met à jour l'état des contacts. En cas d'erreur, elle met à jour l'état de l'erreur.   
      .then(res => res.json())
      .then(data => { setContacts(data); setLoading(false); })
      .catch(() => { setError('Impossible de contacter le serveur'); setLoading(false); });
  };
// Le hook useEffect est utilisé pour appeler la fonction fetchContacts une fois que le composant est monté, ce qui permet de charger les contacts dès le démarrage de l'application.
  useEffect(() => { fetchContacts(); }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
// La fonction handleChange est utilisée pour gérer les changements dans le formulaire de création de contact. Elle met à jour l'état du formulaire en fonction des champs modifiés par l'utilisateur.
  const handleSubmit = e => {
    e.preventDefault();
    fetch(`${API}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then(res => res.json())
      .then(() => {
        setForm({ firstName: '', lastName: '', email: '', company: '', phone: '' });
        fetchContacts();
      })
      .catch(() => setError('Erreur lors de la création du contact'));
  };
//la fonction handdelete est utilisée pour supprimer un contact en fonction de son ID. Elle effectue une requête DELETE à l'endpoint /contact/:id de l'API backend. Après la suppression, elle rafraîchit la liste des contacts en appelant fetchContacts. En cas d'erreur, elle met à jour l'état de l'erreur.
  const handleDelete = id => {
    fetch(`${API}/contact/${id}`, { method: 'DELETE' })
      .then(() => fetchContacts())
      .catch(() => setError('Erreur lors de la suppression'));
  };

  return (
  // Le rendu du composant affiche un formulaire pour créer un nouveau contact, une liste des contacts existants avec la possibilité de les supprimer, et gère les états de chargement et d'erreur pour une meilleure expérience utilisateur.  
    <div className="App">
      <h1>CRM - Gestion des contacts</h1>

      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>Nouveau contact</h2>
        <div className="form-row">
          <input name="firstName" placeholder="Prénom" value={form.firstName} onChange={handleChange} required />
          <input name="lastName" placeholder="Nom" value={form.lastName} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="phone" placeholder="Téléphone" value={form.phone} onChange={handleChange} />
        </div>
        <div className="form-row">
          <input name="company" placeholder="Entreprise" value={form.company} onChange={handleChange} />
        </div>
        <button type="submit">Ajouter le contact</button>
      </form>
// Affichage des erreurs éventuelles lors des opérations de création, suppression ou chargement des contacts. Si une erreur est présente dans l'état, elle est affichée à l'utilisateur pour l'informer du problème.
      {error && <p className="error">{error}</p>}

      <div className="contact-list">
        <h2>Liste des contacts ({contacts.length})</h2>
        {loading ? (
          <p>Chargement...</p>
        ) : contacts.length === 0 ? (
          <p>Aucun contact pour le moment.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Prénom</th>
                <th>Nom</th>
                <th>Email</th>
                <th>Téléphone</th>
                <th>Entreprise</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map(c => (
                <tr key={c._id}>
                  <td>{c.firstName}</td>
                  <td>{c.lastName}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>{c.company}</td>
                  <td>
                    <button className="delete-btn" onClick={() => handleDelete(c._id)}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;
