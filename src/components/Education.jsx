
import "../styles/Education.css";

export default function Education() {
    return (
        <section className="edu-section">
            <h2>Education Experience</h2>

            <form>
                <div className="form-edu">
                    <label>School Name</label>
                    <input
                        id="school"
                        type="text"
                        placeholder="Enter school name"
                    />
                </div>

                <div className="form-edu">
                    <label>Title of Study</label>
                    <input
                        id="study"
                        type="text"
                        placeholder="Enter title of study"
                    />
                </div>

                <div className="form-edu">
                    <label>Date of Study</label>
                    <input
                        id="date"
                        type="date"
                    />
                </div>

                <button type="submit">Submit</button>
            </form>

            {/* Else */}
            <div>
                <p>
                    <strong>School:</strong>
                </p>

                <p>
                    <strong>Study:</strong>
                </p>

                <p>
                    <strong>Date:</strong>
                </p>

                <button>Edit</button>
            </div>

        </section>
    );
}

