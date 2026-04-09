import { useEffect, useState } from "react";
import "../styles/Profile.css";
import { saveProfile, getProfile } from "../services/profileService";
import { auth } from "../config/firebase";

export default function Profile() {
  const [edit, setEdit] = useState(false);

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    employeeId: "",
    phone: "",
    location: "",
    language: "English",
    image: ""
  });

  useEffect(() => {
    const loadData = async () => {
      const data = await getProfile();

      if (data) {
        setUserData(data);
      } else {
        setUserData((prev) => ({
          ...prev,
          email: auth.currentUser.email
        }));
      }
    };

    loadData();
  }, []);

  const handleSave = async () => {
    await saveProfile(userData);
    setEdit(false);
    alert("Profile saved!");
  };

  return (
    <div className="profile-container">
      <div className="profile-card">

        <img
          src={userData.image || "./bg2.jpg"}
          alt="profile"
          className="profile-img"
        />

        {edit ? (
          <input
            value={userData.name}
            onChange={(e) =>
              setUserData({ ...userData, name: e.target.value })
            }
          />
        ) : (
          <h2>{userData.name}</h2>
        )}

        {/* <p>{userData.email}</p> */}

        <div className="profile-info">
          <p>
            <strong>Employee ID:</strong>{" "}
            {edit ? (
              <input
                value={userData.employeeId}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    employeeId: e.target.value
                  })
                }
              />
            ) : (
              userData.employeeId
            )}
          </p>

          <p>
            <strong>Phone:</strong>{" "}
            {edit ? (
              <input
                value={userData.phone}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    phone: e.target.value
                  })
                }
              />
            ) : (
              userData.phone
            )}
          </p>

          <p>
            <strong>Location:</strong>{" "}
            {edit ? (
              <input
                value={userData.location}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    location: e.target.value
                  })
                }
              />
            ) : (
              userData.location
            )}
          </p>
        </div>

        {edit ? (
          <button className="btn btn-edit" onClick={handleSave}>
            Save
          </button>
        ) : (
          <button
            className="btn btn-edit"
            onClick={() => setEdit(true)}
          >
            Edit Profile
          </button>
        )}

      </div>
    </div>
  );
}
