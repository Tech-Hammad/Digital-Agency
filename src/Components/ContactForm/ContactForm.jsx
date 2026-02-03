import "./ContactForm.css";
import Cloud from "../../assets/Cloud.png";

const ContactForm = () => {
    return (
        <section className="contact-form">
            <div className="container">
                <h1 className="section-title">Start Your Project</h1>

                <div className="form-center">
                    <div className="form-section">
                        <form>
                            <h4 className="form-heading">Client Information</h4>

                            <div className="flex-row">
                                <div className="form-group">
                                    <label>Full Name *</label>
                                    <input type="text" required />
                                </div>

                                <div className="form-group">
                                    <label>Company Name</label>
                                    <input type="text" />
                                </div>
                            </div>

                            <div className="flex-row">
                                <div className="form-group">
                                    <label>Email Address *</label>
                                    <input
                                        type="email"
                                        placeholder="user123@example.com"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input type="tel" />
                                </div>

                                <div className="form-group">
                                    <label>Country *</label>
                                    <input type="text" required />
                                </div>
                            </div>

                            <h4 className="form-heading">Project Details</h4>

                            <div className="form-group">
                                <label>Project Type *</label>
                                <div className="flex-row">
                                    <label className="radio-item">
                                        <input
                                            type="radio"
                                            name="projectType"
                                            defaultChecked
                                        />
                                        Company Website
                                    </label>

                                    <label className="radio-item">
                                        <input type="radio" name="projectType" />
                                        E-commerce Store
                                    </label>

                                    <label className="radio-item">
                                        <input type="radio" name="projectType" />
                                        Web Application
                                    </label>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Required Service *</label>
                                <select required>
                                    <option value="">Select a service</option>
                                    <option value="web-design">Web Design</option>
                                    <option value="web-development">
                                        Web Development
                                    </option>
                                    <option value="ui-ux">UI / UX Design</option>
                                    <option value="seo">SEO Optimization</option>
                                    <option value="maintenance">
                                        Website Maintenance
                                    </option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Project Budget *</label>

                                <label className="budget-option">
                                    <input type="radio" name="budget" />
                                    $50 – $100
                                </label>

                                <label className="budget-option">
                                    <input type="radio" name="budget" />
                                    $100 – $250
                                </label>

                                <label className="budget-option">
                                    <input type="radio" name="budget" />
                                    $500 – $1000
                                </label>

                                <label className="budget-option">
                                    <input type="radio" name="budget" />
                                    Undecided
                                </label>
                            </div>

                            <div className="form-group">
                                <label>Project Description *</label>
                                <textarea
                                    rows="4"
                                    placeholder="Please describe your project requirements, goals, and any specific features you need..."
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Upload Files (Optional)</label>
                                <div
                                    className="file-upload"
                                    onClick={() =>
                                        document.getElementById("fileInput").click()
                                    }
                                >
                                    <img src={Cloud} alt="Upload" />
                                    <p>Click to upload files</p>
                                    <small>
                                        Design files, documents, or reference material
                                        (Max 10MB)
                                    </small>
                                    <input
                                        type="file"
                                        id="fileInput"
                                        hidden
                                        multiple
                                    />
                                </div>
                            </div>

                            <div className="checkbox-row">
                                <input type="checkbox" required />
                                <span>
                                    I agree to the terms and conditions
                                </span>
                            </div>

                            <button type="submit" className="btn-primary">
                                Submit Project Request
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;
