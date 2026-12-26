
import React, { useState } from "react";
import "./Profile.css";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(null);

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    department: "",
    degree: "",
    graduationYear: "",
    currentStatus: "",
    company: "",
    designation: "",
    skills: "",
    experience: "",
    bio: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
    alert("Profile updated in this session. Backend connection is pending.");
  };

  return (
    <div className="profile-page">

<div className="profile-photo-section">
  <div className="profile-photo-preview">
    {profilePhoto ? (
      <img
        src={URL.createObjectURL(profilePhoto)}
        alt="Profile Preview"
      />
    ) : (
      <span>Upload Photo</span>
    )}
  </div>

  {isEditing && (
    <input
      type="file"
      accept="image/*"
      onChange={(e) => {
        const file = e.target.files[0];
        if (file) {
          setProfilePhoto(file);
        }
      }}
    />
  )}
</div>

      <div className="profile-header">
        <div>
          <h1>My Alumni Profile</h1>
          <p>Manage your professional and academic information.</p>
        </div>

        <button
          type="button"
          onClick={() => setIsEditing(!isEditing)}
          className="edit-button"
        >
          {isEditing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <section className="profile-section">
          <h2>Personal Information</h2>

          <div className="profile-grid">
            <div className="profile-field">
              <label>Full Name</label>
              <input
                name="fullName"
                value={profile.fullName}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter your full name"
              />
            </div>

            <div className="profile-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter your email"
              />
            </div>

            <div className="profile-field">
              <label>Phone Number</label>
              <input
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter your phone number"
              />
            </div>
          </div>
        </section>

        <section className="profile-section">
          <h2>Educational Information</h2>

          <div className="profile-grid">
            <div className="profile-field">
              <label>Degree</label>
              <input
                name="degree"
                value={profile.degree}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter your degree"
              />
            </div>

            <div className="profile-field">
              <label>Department</label>
              <input
                name="department"
                value={profile.department}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter your department"
              />
            </div>

            <div className="profile-field">
              <label>Graduation Year</label>
              <input
                type="number"
                name="graduationYear"
                value={profile.graduationYear}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="e.g. 2025"
              />
            </div>
          </div>
        </section>

        
<section className="profile-section">
  <h2>Professional Information</h2>

  <div className="profile-grid">
    <div className="profile-field">
      <label>Current Status</label>
      <select
        name="currentStatus"
        value={profile.currentStatus}
        onChange={handleChange}
        disabled={!isEditing}
      >
        <option value="">Select status</option>
        <option value="Employed">Employed</option>
        <option value="Entrepreneur">Entrepreneur</option>
        <option value="Unemployed">Unemployed</option>
      </select>
    </div>
  </div>

  {profile.currentStatus === "Employed" && (
    <div className="profile-grid">
      <div className="profile-field">
        <label>Company / Organisation</label>
        <input
          name="company"
          value={profile.company}
          onChange={handleChange}
          disabled={!isEditing}
          placeholder="Enter company name"
        />
      </div>

      <div className="profile-field">
        <label>Designation</label>
        <input
          name="designation"
          value={profile.designation}
          onChange={handleChange}
          disabled={!isEditing}
          placeholder="Enter your designation"
        />
      </div>

      <div className="profile-field">
        <label>Work Experience</label>
        <input
          name="experience"
          value={profile.experience}
          onChange={handleChange}
          disabled={!isEditing}
          placeholder="e.g. 2 years"
        />
      </div>
    </div>
  )}

  {profile.currentStatus === "Entrepreneur" && (
    <div className="profile-field">
      <p>
        You can create your detailed Business Profile in Module 5:
        Business Collaboration.
      </p>
    </div>
  )}

  
{profile.currentStatus === "Unemployed" && (
  <div>
    <div className="profile-field">
      <label>Career Interests</label>
      <input
        name="careerInterests"
        value={profile.careerInterests || ""}
        onChange={handleChange}
        disabled={!isEditing}
        placeholder="Enter your career interests"
      />
    </div>

    <div className="profile-field">
      <label>Additional Qualifications</label>
      <textarea
        name="qualifications"
        value={profile.qualifications || ""}
        onChange={handleChange}
        disabled={!isEditing}
        placeholder="Enter certifications, courses or additional qualifications"
        rows="3"
      />
    </div>
  </div>
)}

</section>


        <section className="profile-section">
          <h2>Skills & About</h2>

          <div className="profile-field">
            <label>Skills</label>
            <input
              name="skills"
              value={profile.skills}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="e.g. Python, Java, Communication"
            />
          </div>

          <div className="profile-field">
            <label>Professional Summary</label>
            <textarea
              name="bio"
              value={profile.bio}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="Write a short introduction about yourself"
              rows="4"
            />
          </div>
        </section>

        {isEditing && (
          <button type="submit" className="save-button">
            Save Changes
          </button>
        )}
      </form>
    </div>
  );
}

export default Profile;
