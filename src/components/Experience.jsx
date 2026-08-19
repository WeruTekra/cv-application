
import "../styles/Experience.css";

export default function Experience() {

    return (
        <section className="exp-section">
            <h2>Practical Experience</h2>

            <form>
                <div className="form-exp">
                    <label>Company Name</label>
                    <input
                        id="company"
                        type="text"
                        placeholder="Enter company name"
                        required
                    />
                </div>

                <div className="form-exp">
                    <label>Position Title</label>
                    <input
                        id="position"
                        type="text"
                        placeholder="Enter your position"
                        required
                    />
                </div>

                <div className="form-exp">
                    <label>
                        Main Responsibilities
                    </label>
                    <textarea
                        id="responsibilities"
                        placeholder="Describe your responsibilities"
                        required
                    />
                </div>

                <button>Submit</button>
            </form>
        </section>
    );
}

