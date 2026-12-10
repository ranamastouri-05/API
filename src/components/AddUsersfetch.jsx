
//FETCH

import {useState, useEffect} from "react";
function AddUser() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const URL = "https://jsonplaceholder.typicode.com/users";
async function handleSubmit(e) {
    e.preventDefault();
    try {  
    const res = await fetch(URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, email }),
    });
    if (!res.ok) {
        throw new Error("Erreur HTTP: " + res.status);
    }
    const data = await res.json();
    console.log("Utilisateur ajouté:", data);
    setName("");
    setEmail("");
    } catch (error) {
        console.error("Erreur lors de l'ajout de l'utilisateur:", error);
    }
}
return (
    <div>
    <h1>Ajouter un utilisateur</h1>
    <form onSubmit={handleSubmit}>
    <input
        type="text"
        placeholder="Nom"
        value={name}
        onChange={(e) => setName(e.target.value)}
    />
    <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
    />
    <button type="submit">Ajouter</button>
</form>
</div>
);
}
export default AddUser;