import "../styles/upload.css";

function Upload() {

    return (

        <div className="upload-container">
            <div className="upload-card">
                <h1>Upload Video</h1>
                <p>Share your videos with the world.</p>

                <form>
                    <div className="input-group">
                        <label>Thumbnail</label>
                        <input type="file" />
                    </div>

                    <div className="input-group">
                        <label>Video File</label>
                        <input type="file" />
                    </div>

                    <div className="input-group">
                        <label>Video Title</label>

                        <input type="text" placeholder="Enter video title" />
                    </div>

                    <div className="input-group">
                        <label>Description</label>

                        <textarea rows="5" placeholder="Enter description" >
                            </textarea>
                    </div>

                    <div className="input-group">
                        <label>Category</label>
                        <select>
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
                            <input type="radio" name="visibility" />
                            Public
                        </label>

                        <label>
                            <input type="radio" name="visibility" />
                            Private
                        </label>
                    </div>

                    <div className="input-group">
                        <label>Tags</label>

                        <input  type="text" placeholder="react,nodejs,javascript" />
                    </div>

                    <button>
                        Upload Video
                    </button>

                </form>

            </div>

        </div>

    )

}

export default Upload;