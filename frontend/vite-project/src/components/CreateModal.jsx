import { useState } from "react";
import API from "../api";

function CreateModal({ close, refresh }) {
  const [form, setForm] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    setForm({ ...form, photo: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    for (let key in form) {
      data.append(key, form[key]);
    }

    await API.post("/employees", data);

    refresh();
    close();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Create Employee</h3>

        <form onSubmit={handleSubmit} className="form">
          <input
            name="fullName"
            placeholder="Full Name"
            required
            onChange={handleChange}
          />
          <input type="date" name="dob" required onChange={handleChange} />
          <input
            name="email"
            placeholder="Email"
            required
            onChange={handleChange}
          />
          <input
            name="phone"
            placeholder="Phone"
            required
            onChange={handleChange}
          />

          <select name="department" required onChange={handleChange}>
            <option value="">Department</option>
            <option value="HR">HR</option>
            <option value="IT">IT</option>
          </select>

          <select name="designation" required onChange={handleChange}>
            <option value="">Designation</option>
            <option value="Manager">Manager</option>
            <option value="Developer">Developer</option>
          </select>

          <select name="gender" required onChange={handleChange}>
            <option value="">Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <input type="file" required onChange={handleFile} />

          <button type="submit">Submit</button>
          <button type="button" onClick={close}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateModal;
