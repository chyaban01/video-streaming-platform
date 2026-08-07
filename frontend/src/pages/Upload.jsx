import { useState } from "react";
import VIDEO_API from "../api/video";
import "../styles/upload.css";

function Upload() {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "Education",
        tags: "",
        visibility: "Public",
        thumbnail: null,
        video: null,
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        const { name, value, files } = e.target;

        if (files) {

            setFormData({
                ...formData,
                [name]: files[0],
            });

        } else {

            setFormData({
                ...formData,
                [name]: value,
            });

        }

    };

    const handleUpload = async (e) => {

        e.preventDefault();

        if (
            !formData.title ||
            !formData.description ||
            !formData.thumbnail ||
            !formData.video
        ) {

            alert("Please fill all required fields.");

            return;

        }

        const data = new FormData();

        data.append("title", formData.title);
        data.append("description", formData.description);
        data.append("category", formData.category);

        // Temporary userId (replace later after JWT integration)
        const user = JSON.parse(localStorage.getItem("user"));

        data.append("uploadedBy", user?.id || "Anonymous");

        data.append("thumbnail", formData.thumbnail);
        data.append("video", formData.video);

        try {

            setLoading(true);

            const response = await VIDEO_API.post(
                "/upload",
                data,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            alert(response.data.message);

            setFormData({
                title: "",
                description: "",
                category: "Education",
                tags: "",
                visibility: "Public",
                thumbnail: null,
                video: null,
            });

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Upload Failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="upload-container">

            <div className="upload-card">

                <h1>Upload Video</h1>

                <p>Share your videos with the world.</p>

                <form onSubmit={handleUpload}>

                    <div className="input-group">

                        <label>Thumbnail</label>

                        <input
                            type="file"
                            name="thumbnail"
                            accept="image/*"
                            onChange={handleChange}
                        />

                    </div>

                    <div className="input-group">

                        <label>Video File</label>

                        <input
                            type="file"
                            name="video"
                            accept="video/*"
                            onChange={handleChange}
                        />

                    </div>

                    <div className="input-group">

                        <label>Video Title</label>

                        <input
                            type="text"
                            name="title"
                            placeholder="Enter video title"
                            value={formData.title}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="input-group">

                        <label>Description</label>

                        <textarea
                            rows="5"
                            name="description"
                            placeholder="Enter description"
                            value={formData.description}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="input-group">

                        <label>Category</label>

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                        >
                            <option>Education</option>
                            <option>Technology</option>
                            <option>Gaming</option>
                            <option>Music</option>
                            <option>Sports</option>
                            <option>Entertainment</option>
                        </select>

                    </div>

                    <div className="radio-group">

                        <label>

                            <input
                                type="radio"
                                name="visibility"
                                value="Public"
                                checked={formData.visibility === "Public"}
                                onChange={handleChange}
                            />

                            Public

                        </label>

                        <label>

                            <input
                                type="radio"
                                name="visibility"
                                value="Private"
                                checked={formData.visibility === "Private"}
                                onChange={handleChange}
                            />

                            Private

                        </label>

                    </div>

                    <div className="input-group">

                        <label>Tags</label>

                        <input
                            type="text"
                            name="tags"
                            placeholder="react,nodejs,javascript"
                            value={formData.tags}
                            onChange={handleChange}
                        />

                    </div>

                    <button type="submit">

                        {loading ? "Uploading..." : "Upload Video"}

                    </button>

                </form>

            </div>

        </div>

    );

}

export default Upload;