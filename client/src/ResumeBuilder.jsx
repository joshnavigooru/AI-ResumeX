
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaceDetector,
    FilesetResolver
} from "@mediapipe/tasks-vision";
import "./App.css";

function ResumeBuilder() {
    const navigate = useNavigate();

    const [resume, setResume] = useState({
        name: "",
        title: "",
        email: "",
        phone: "",
        location: "",
        summary: "",
        education: "",
        skills: "",
        projects: "",
        experience: ""
    });

    const [photo, setPhoto] = useState("");
    const [originalPhoto, setOriginalPhoto] = useState("");
    const [faceBox, setFaceBox] = useState(null);
    const [template, setTemplate] = useState("modern");
    const [processingPhoto, setProcessingPhoto] = useState(false);
    const [faceMessage, setFaceMessage] = useState("");

    const handleChange = (e) => {
        setResume((previous) => ({
            ...previous,
            [e.target.name]: e.target.value
        }));
    };

    const handlePhotoChange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Please select an image smaller than 5 MB.");
            e.target.value = "";
            return;
        }

        setProcessingPhoto(true);
        setFaceMessage("Detecting face...");
        setPhoto("");
        setFaceBox(null);

        const imageUrl = URL.createObjectURL(file);

        try {
            const image = new Image();

            await new Promise((resolve, reject) => {
                image.onload = resolve;
                image.onerror = reject;
                image.src = imageUrl;
            });

            setOriginalPhoto(imageUrl);

            const vision = await FilesetResolver.forVisionTasks(
                "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
            );

            const detector = await FaceDetector.createFromOptions(
                vision,
                {
                    baseOptions: {
                        modelAssetPath:
                            "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite",
                        delegate: "CPU"
                    },
                    runningMode: "IMAGE",
                    minDetectionConfidence: 0.35
                }
            );

            let detections = [];

            try {
                // First, detect faces in the complete image.
                const fullResult = detector.detect(image);

                detections.push(
                    ...(fullResult.detections || []).map((d) => ({
                        box: d.boundingBox,
                        score: d.categories?.[0]?.score || 0
                    }))
                );

                // Then examine overlapping enlarged image sections.
                // This can help when the face is small in a full-body photo.
                const fractions = [0, 0.25, 0.5];

                for (const yFraction of fractions) {
                    for (const xFraction of fractions) {
                        const tileWidth = image.width * 0.5;
                        const tileHeight = image.height * 0.5;

                        const sourceX = Math.min(
                            xFraction * image.width,
                            image.width - tileWidth
                        );

                        const sourceY = Math.min(
                            yFraction * image.height,
                            image.height - tileHeight
                        );

                        const tileCanvas = document.createElement("canvas");
                        tileCanvas.width = 640;
                        tileCanvas.height = 640;

                        const ctx = tileCanvas.getContext("2d");

                        ctx.drawImage(
                            image,
                            sourceX,
                            sourceY,
                            tileWidth,
                            tileHeight,
                            0,
                            0,
                            640,
                            640
                        );

                        const tileResult = detector.detect(tileCanvas);

                        for (const detection of tileResult.detections || []) {
                            const b = detection.boundingBox;

                            // Convert tile coordinates into original-photo coordinates.
                            detections.push({
                                box: {
                                    originX:
                                        sourceX + (b.originX / 640) * tileWidth,
                                    originY:
                                        sourceY + (b.originY / 640) * tileHeight,
                                    width: (b.width / 640) * tileWidth,
                                    height: (b.height / 640) * tileHeight
                                },
                                score: detection.categories?.[0]?.score || 0
                            });
                        }
                    }
                }
            } finally {
                detector.close();
            }

            // Keep reasonably confident detections.
            const validFaces = detections.filter(
                (d) =>
                    d.score >= 0.35 &&
                    d.box.width > 0 &&
                    d.box.height > 0
            );

            if (validFaces.length === 0) {
                setFaceMessage(
                    "No face found. Try a clearer photo with the face visible."
                );
                setFaceBox(null);
                setPhoto("");
                return;
            }

            // Choose the highest-confidence face.
            validFaces.sort((a, b) => b.score - a.score);

            const face = validFaces[0].box;

            setFaceBox({
                left: (face.originX / image.width) * 100,
                top: (face.originY / image.height) * 100,
                width: (face.width / image.width) * 100,
                height: (face.height / image.height) * 100
            });

            // Crop the detected face into a separate square preview.
            const padding = 0.25;

            const cropSize =
                Math.max(face.width, face.height) * (1 + padding * 2);

            const centerX = face.originX + face.width / 2;
            const centerY = face.originY + face.height / 2;

            const cropX = Math.max(
                0,
                Math.min(centerX - cropSize / 2, image.width - cropSize)
            );

            const cropY = Math.max(
                0,
                Math.min(centerY - cropSize / 2, image.height - cropSize)
            );

            const safeWidth = Math.min(cropSize, image.width);
            const safeHeight = Math.min(cropSize, image.height);

            const canvas = document.createElement("canvas");
            canvas.width = 500;
            canvas.height = 500;

            const context = canvas.getContext("2d");

            context.drawImage(
                image,
                cropX,
                cropY,
                safeWidth,
                safeHeight,
                0,
                0,
                500,
                500
            );

            setPhoto(canvas.toDataURL("image/jpeg", 0.95));
            setFaceMessage("Face detected successfully!");

        } catch (error) {
            console.error("Face detection error:", error);
            setFaceMessage(
                "Face detection failed. Check your internet connection and try again."
            );
        } finally {
            URL.revokeObjectURL(imageUrl);
            setProcessingPhoto(false);
        }
    };

    const handlePrint = () => {
        window.print();
    };

    const removePhoto = () => {
        setPhoto("");
        setOriginalPhoto("");
        setFaceBox(null);
        setFaceMessage("");
    };

    return (
        <div className={`resume-builder-page template-${template}`}>
            <nav className="navbar no-print">
                <div className="logo">
                    <span>AI</span> ResumeX
                </div>

                <button
                    type="button"
                    className="login-btn"
                    onClick={() => navigate("/dashboard")}
                >
                    Back to Dashboard
                </button>
            </nav>

            <main className="builder-container">
                <h1 className="no-print">Create Your Resume</h1>

                <p className="no-print">
                    Enter your details and preview your resume.
                </p>

                <div className="builder-layout">
                    <form
                        className="resume-form no-print"
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <h2>Face Detection</h2>

                        <label htmlFor="resume-photo">
                            Upload your photo (maximum 5 MB)
                        </label>

                        <input
                            id="resume-photo"
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoChange}
                            disabled={processingPhoto}
                        />

                        {processingPhoto && (
                            <p>Detecting face. Please wait...</p>
                        )}

                        {faceMessage && <p>{faceMessage}</p>}

                        {originalPhoto && (
                            <div style={{ marginTop: "15px" }}>
                                <h3>Original Photo</h3>

                                <div
                                    style={{
                                        position: "relative",
                                        display: "inline-block",
                                        maxWidth: "100%"
                                    }}
                                >
                                    <img
                                        src={originalPhoto}
                                        alt="Original uploaded photo"
                                        style={{
                                            display: "block",
                                            width: "100%",
                                            maxWidth: "350px",
                                            height: "auto"
                                        }}
                                    />

                                    {faceBox && (
                                        <div
                                            style={{
                                                position: "absolute",
                                                left: `${faceBox.left}%`,
                                                top: `${faceBox.top}%`,
                                                width: `${faceBox.width}%`,
                                                height: `${faceBox.height}%`,
                                                border: "3px solid #00d084",
                                                boxSizing: "border-box",
                                                pointerEvents: "none"
                                            }}
                                        />
                                    )}
                                </div>
                            </div>
                        )}

                        {photo && (
                            <div style={{ marginTop: "20px" }}>
                                <h3>Detected Face Preview</h3>

                                <img
                                    src={photo}
                                    alt="Detected face"
                                    style={{
                                        width: "180px",
                                        height: "180px",
                                        objectFit: "cover",
                                        borderRadius: "12px",
                                        border: "3px solid #00d084"
                                    }}
                                />

                                <p>Face extracted successfully.</p>

                                <button
                                    type="button"
                                    className="login-btn"
                                    onClick={removePhoto}
                                >
                                    Remove Photo
                                </button>
                            </div>
                        )}

                        <h2>Choose a Template</h2>

                        <select
                            value={template}
                            onChange={(e) => setTemplate(e.target.value)}
                        >
                            <option value="modern">Modern Professional</option>
                            <option value="classic">Classic</option>
                            <option value="minimal">Minimal</option>
                        </select>

                        <h2>Personal Details</h2>

                        <input
                            name="name"
                            placeholder="Full Name"
                            value={resume.name}
                            onChange={handleChange}
                        />

                        <input
                            name="title"
                            placeholder="Professional Title"
                            value={resume.title}
                            onChange={handleChange}
                        />

                        <input
                            name="email"
                            type="email"
                            placeholder="Email"
                            value={resume.email}
                            onChange={handleChange}
                        />

                        <input
                            name="phone"
                            placeholder="Phone Number"
                            value={resume.phone}
                            onChange={handleChange}
                        />

                        <input
                            name="location"
                            placeholder="City, Country"
                            value={resume.location}
                            onChange={handleChange}
                        />

                        <h2>Professional Summary</h2>

                        <textarea
                            name="summary"
                            placeholder="Write a professional summary"
                            value={resume.summary}
                            onChange={handleChange}
                        />

                        <h2>Education</h2>

                        <textarea
                            name="education"
                            placeholder="Degree, college, graduation year, CGPA"
                            value={resume.education}
                            onChange={handleChange}
                        />

                        <h2>Skills</h2>

                        <textarea
                            name="skills"
                            placeholder="Java, Python, SQL, React..."
                            value={resume.skills}
                            onChange={handleChange}
                        />

                        <h2>Projects</h2>

                        <textarea
                            name="projects"
                            placeholder="Project names and descriptions"
                            value={resume.projects}
                            onChange={handleChange}
                        />

                        <h2>Experience / Internships</h2>

                        <textarea
                            name="experience"
                            placeholder="Role, organization, responsibilities"
                            value={resume.experience}
                            onChange={handleChange}
                        />

                        <button
                            type="button"
                            className="primary-btn"
                            onClick={handlePrint}
                        >
                            Download / Save as PDF
                        </button>
                    </form>

                    <section className="resume-paper">
                        <header className="resume-header">
                            {photo && (
                                <img
                                    className="resume-photo"
                                    src={photo}
                                    alt="Detected face"
                                />
                            )}

                            <h1>{resume.name || "Your Name"}</h1>

                            <h3>
                                {resume.title || "Professional Title"}
                            </h3>

                            <p>
                                {[
                                    resume.email,
                                    resume.phone,
                                    resume.location
                                ]
                                    .filter(Boolean)
                                    .join(" | ")}
                            </p>
                        </header>

                        {resume.summary && (
                            <section>
                                <h2>PROFILE</h2>
                                <p>{resume.summary}</p>
                            </section>
                        )}

                        {resume.education && (
                            <section>
                                <h2>EDUCATION</h2>
                                <p className="preserve-lines">
                                    {resume.education}
                                </p>
                            </section>
                        )}

                        {resume.skills && (
                            <section>
                                <h2>SKILLS</h2>
                                <p className="preserve-lines">
                                    {resume.skills}
                                </p>
                            </section>
                        )}

                        {resume.projects && (
                            <section>
                                <h2>PROJECTS</h2>
                                <p className="preserve-lines">
                                    {resume.projects}
                                </p>
                            </section>
                        )}

                        {resume.experience && (
                            <section>
                                <h2>EXPERIENCE</h2>
                                <p className="preserve-lines">
                                    {resume.experience}
                                </p>
                            </section>
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
}

export default ResumeBuilder;
