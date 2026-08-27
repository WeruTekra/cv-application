
import { useState } from "react";
import "../styles/GeneralInfo.css";

export default function GeneralInfo() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    const [isEditing, setIsEditing] = useState(true);

    function handleSubmit(e) {
        e.preventDefault();
        setIsEditing(false);
    }

    function handleEdit() {
        setIsEditing(true);
    }

    return (
        <section className="cv-section">
            <h2>General Information</h2>

            {isEditing ? (
                < form onSubmit={handleSubmit}>
                    {/* name */}
                    < div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            required
                        />
                    </div>

                    {/* email */}
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    {/* Phone */}
                    <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                            id="phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Enter your phone number"
                            required
                        />
                    </div>

                    <button type="submit">Submit</button>
                </form >

            ) : (

                < div className="submitted-info">
                    <p>
                        <strong>
                            Name:
                            {name}
                        </strong>
                    </p>

                    <p>
                        <strong>
                            Email:
                            {email}
                        </strong>
                    </p>

                    <p>
                        <strong>
                            Phone:
                            {phone}
                        </strong>
                    </p>

                    <button onClick={handleEdit}>Edit</button>
                </div>

            )}
        </section >
    );
}

