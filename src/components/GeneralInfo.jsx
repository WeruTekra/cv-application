
import "../styles/GeneralInfo.css";

export default function GeneralInfo() {


    return (
        <section className="cv-section">
            <h2>General Information</h2>

            <form>
                {/* name */}
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        id="name"
                        type="text"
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
                        placeholder="Enter your phone number"
                        required
                    />
                </div>

                <button type="submit">Submit</button>
            </form>

            {/* else if */}
            <div className="submitted-info">
                <p>
                    <strong>Name</strong>
                </p>

                <p>
                    <strong>Email</strong>
                </p>

                <p>
                    <strong>Phone</strong>
                </p>

                <button>Edit</button>
            </div>


        </section>
    );
}

