
import { useState } from "react";
import "../styles/Education.css";

export default function Education() {

    const [school, setSchool] = useState("");
    const [study, setStudy] = useState("");
    const [date, setDate] = useState("");

    const [isEditing, setIsEditing] = useState(true);

    function handleSubmit(e) {
        e.preventDefault();
        setIsEditing(false);
    }

    function handleEdit() {
        setIsEditing(true);
    }

    return (
        <section className="edu-section">
            <h2>Education Experience</h2>

            {isEditing ? (
                <form onSubmit={handleSubmit}>
                    <div className="form-edu">
                        <label htmlFor="school">School Name</label>
                        <input
                            id="school"
                            type="text"
                            value={school}
                            onChange={(e) => setSchool(e.target.value)}
                            placeholder="Enter school name"
                            required
                        />
                    </div>

                    <div className="form-edu">
                        <label htmlFor="study">Title of Study</label>
                        <input
                            id="study"
                            type="text"
                            value={study}
                            onChange={(e) => setStudy(e.target.value)}
                            placeholder="Enter title of study"
                            required
                        />
                    </div>

                    <div className="form-edu">
                        <label htmlFor="date">Date of Study</label>
                        <input
                            id="date"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit">Submit</button>
                </form>

            ) : (
                <div className="submitted-info">
                    <p>
                        <strong>
                            School:
                            {school}
                        </strong>
                    </p>

                    <p>
                        <strong>
                            Study:
                            {study}
                        </strong>
                    </p>

                    <p>
                        <strong>
                            Date:
                            {date}
                        </strong>
                    </p>

                    <button onClick={handleEdit}>Edit</button>
                </div>

            )}
        </section>
    );
}

