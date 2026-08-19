import GeneralInfo from "./GeneralInfo";
import Education from "./Education";
import Experience from "./Experience";

import "../styles/CV.css";


export default function CV() {
    return (
        <main className="cv-container">
            <h1>CV Application</h1>

            <GeneralInfo />
            <Education />
            <Experience />

        </main>
    );
}