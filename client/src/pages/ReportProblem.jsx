
import { useState } from 'react';
import { Camera, MapPin, Send } from 'lucide-react';
import './ReportProblem.css';
function ReportProblem() {
  const [form, setForm] = useState({
    title: '',
    category: 'Infrastructure',
    location: '',
    priority: 'Medium',
    description: '',
    anonymous: false
  });

  const [photo, setPhoto] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const problem = {
      ...form,
      id: Date.now(),
      photo: photo ? URL.createObjectURL(photo) : null,
      status: 'Open',
      createdAt: new Date().toLocaleDateString()
    };

    const existing = JSON.parse(
      localStorage.getItem('college360-problems') || '[]'
    );

    localStorage.setItem(
      'college360-problems',
      JSON.stringify([...existing, problem])
    );

    window.dispatchEvent(new Event('college360-updated'));

    alert('Problem reported successfully!');

    setForm({
      title: '',
      category: 'Infrastructure',
      location: '',
      priority: 'Medium',
      description: '',
      anonymous: false
    });

    setPhoto(null);
  };

  return (
    <div className="report-page">
      <div className="report-heading">
        <span>CAMPUS 360</span>
        <h1>Report a Problem</h1>
        <p>Help us identify and resolve campus issues.</p>
      </div>

      <form className="report-form" onSubmit={handleSubmit}>
        <label>Problem Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Water cooler not working"
          required
        />

        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange}>
          <option>Infrastructure</option>
          <option>Electrical</option>
          <option>Water & Sanitation</option>
          <option>Cleanliness</option>
          <option>Laboratory Equipment</option>
          <option>Safety</option>
          <option>Other</option>
        </select>

        <label>Location</label>
        <input
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="e.g. Block A - First Floor"
          required
        />

        <label>Priority</label>
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Describe the problem in detail..."
          rows="5"
          required
        />

        <label className="photo-label">
          <Camera size={18} />
          Upload a photo (optional)
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhoto(e.target.files[0])}
        />

        {photo && <p>{photo.name}</p>}

        <label className="anonymous-option">
          <input
            type="checkbox"
            name="anonymous"
            checked={form.anonymous}
            onChange={handleChange}
          />
          Report anonymously
        </label>

        <button className="submit-report" type="submit">
          <Send size={17} />
          Submit Problem
        </button>
      </form>
    </div>
  );
}

export default ReportProblem;
