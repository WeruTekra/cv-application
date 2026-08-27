
import { useState } from "react";
import "../styles/Experience.css";

export default function Experience() {

    const [company, setCompany] = useState("");
    const [position, setPosition] = useState("");
    const [responsibilities, setResponsibilities] = useState("");
    const [from, setFrom] = useState("");
    const [until, setUntil] = useState("");

    const [isEditing, setIsEditing] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        setIsEditing(false);
    }

    function handleEdit() {
        setIsEditing(true);
    }

    return (
        <section className="exp-section">
            <h2>Practical Experience</h2>

            {isEditing ? (
                <form onSubmit={handleSubmit}>
                    <div className="form-exp">
                        <label htmlFor="company">Company Name</label>
                        <input
                            id="company"
                            type="text"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Enter company name"
                            required
                        />
                    </div>

                    <div className="form-exp">
                        <label htmlFor="position">Position Title</label>
                        <input
                            id="position"
                            type="text"
                            value={position}
                            onChange={(e) => setPosition(e.target.value)}
                            placeholder="Enter your position"
                            required
                        />
                    </div>

                    <div className="form-exp">
                        <label htmlFor="responsibilities">
                            Main Responsibilities
                        </label>
                        <textarea
                            id="responsibilities"
                            value={responsibilities}
                            onChange={(e) => setResponsibilities(e.target.value)}
                            placeholder="Describe your responsibilities"
                            rows="5"
                            required
                        />
                    </div>

                    <div className="form-exp">
                        <label htmlFor="from">From</label>
                        <input
                            id="from"
                            type="date"
                            value={from}
                            onChange={(e) => setFrom(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-exp">
                        <label htmlFor="until">Until</label>
                        <input
                            id="until"
                            type="date"
                            value={until}
                            onChange={(e) => setUntil(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit">Submit</button>
                </form>
            ) : (
                <div className="submitted-info">
                    <p>
                        <strong>
                            Company:
                        </strong>
                        {company}
                    </p>
                    <p>
                        <strong>
                            Position:
                        </strong>
                        {position}
                    </p>
                    <p>
                        <strong>
                            Responsibilities:
                        </strong>
                        {responsibilities}
                    </p>
                    <p>
                        <strong>
                            From:
                        </strong>
                        {from}
                    </p>
                    <p>
                        <strong>
                            Until:
                        </strong>
                        {until}
                    </p>

                    <button onClick={handleEdit}>Edit</button>
                </div>
            )}
        </section>
    );
}

