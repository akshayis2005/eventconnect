import { useEffect, useState } from "react";

import {
  addProviderAPI,
  getAllProvidersAPI,
  updateProviderAPI,
  deleteProviderAPI,
} from "../services/api";
function ManageTeams() {
  // Store all event teams
  const [teams, setTeams] = useState([]);

  // Form states
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [rating, setRating] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  // Store editing team ID
  const [editId, setEditId] = useState(null);

  // GET all providers
  const getAllProviders = async () => {
    try {
      const response = await getAllProvidersAPI();
      setTeams(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch providers when page loads
  useEffect(() => {
    getAllProviders();
  }, []);

  // EDIT provider
  const handleEdit = (team) => {
    setEditId(team.id);

    setName(team.name);
    setCategory(team.category);
    setLocation(team.location);
    setPrice(team.price);
    setRating(team.rating);
    setImage(team.image);
    setDescription(team.description);
  };

  // ADD or UPDATE provider
  const handleSubmit = async (e) => {
    e.preventDefault();

    const providerData = {
      name,
      category,
      location,
      price: Number(price),
      rating: Number(rating),
      image,
      description,
    };

    try {
      if (editId !== null) {
        // UPDATE existing team
        await updateProviderAPI(editId, providerData);

        alert("Event team updated successfully!");
      } else {
        // ADD new team
        await addProviderAPI(providerData);

        alert("Event team added successfully!");
      }

      // Refresh team list
      await getAllProviders();

      // Reset edit ID
      setEditId(null);

      // Clear form
      setName("");
      setCategory("");
      setLocation("");
      setPrice("");
      setRating("");
      setImage("");
      setDescription("");
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };
  // DELETE provider
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event team?",
    );

    if (confirmDelete) {
      try {
        await deleteProviderAPI(id);

        alert("Event team deleted successfully!");

        getAllProviders();
      } catch (error) {
        console.log(error);
        alert("Something went wrong!");
      }
    }
  };
  return (
    <div className="container py-5">
      <h2 className="team-head ">Manage Event Teams</h2>

      <p>Add new event professionals to EventConnect.</p>

      {/* ADD / UPDATE TEAM FORM */}

      <form onSubmit={handleSubmit} className=" form mt-4" >
        <div className=" mb-3">
          <label className="form-label">Team Name</label>

          <input
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Category</label>

          <input
            className="form-control"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Wedding Decoration"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Location</label>

          <input
            className="form-control"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Kannur, Kerala"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Starting Price</label>

          <input
            type="number"
            className="form-control"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Rating</label>

          <input
            type="number"
            step="0.1"
            min="0"
            max="5"
            className="form-control"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Image URL</label>

          <input
            type="url"
            className="form-control"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>

          <textarea
            className="form-control"
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          {editId !== null ? "Update Event Team" : "Add Event Team"}
        </button>

        {/* Cancel editing */}
        {editId !== null && (
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => {
              setEditId(null);
              setName("");
              setCategory("");
              setLocation("");
              setPrice("");
              setRating("");
              setImage("");
              setDescription("");
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <hr className="my-5" />

      {/* DISPLAY ALL TEAMS */}

      <h3 className="mb-4">All Event Teams</h3>

      <div className="row g-4">
        {teams.map((team) => (
          <div className="col-md-6 col-lg-4" key={team.id}>
            <div className="card shadow-sm h-100">
              <img
                src={team.image}
                className="card-img-top"
                alt={team.name}
                style={{
                  height: "200px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">
                <h5>{team.name}</h5>

                <p>{team.category}</p>

                <p>{team.location}</p>

                <h6>₹{team.price}</h6>

                <p>Rating: ⭐ {team.rating}</p>

                <p>{team.description}</p>

                <button
                  className="btn btn-primary"
                  onClick={() => handleEdit(team)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger ms-2"
                  onClick={() => handleDelete(team.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManageTeams;
