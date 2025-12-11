import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [users, setUsers] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [searchValue, setSearchValue] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((json) => {
        setUsers(json);
        setLoading(false);
      })
      .catch((err) => {
        console.warn(err);
        alert("Помилка при отриманні користувачів");
      });
  }, []);

  const onChangeSearch = (event) => {
    setSearchValue(event.target.value);
  };

  useEffect(() => {
    if (selectedUser) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedUser]);

  return (
    <div className="App">
      <h1>Список користувачів</h1>
      <div className="search-input">
        <input
          value={searchValue}
          onChange={onChangeSearch}
          className="search-input"
          placeholder="Знайти користувача..."
        />
      </div>
      {isLoading ? (
        <div className="skeleton"></div>
      ) : (
        <ul className="users-list">
          {users
            .filter((obj) => {
              const fullName = (obj.name + obj.username).toLowerCase();
              return fullName.includes(searchValue.toLowerCase());
            })
            .map((obj) => (
              <li
                key={obj.id}
                className="user-card"
                onClick={() => setSelectedUser(obj)}
                style={{ cursor: "pointer" }}
              >
                <img
                  className="user-avatar"
                  src={`https://i.pravatar.cc/150?u=${obj.id}`}
                  alt="User"
                />
                <h3>{obj.name}</h3>
                <p>@{obj.username}</p>
                <p>{obj.email}</p>
              </li>
            ))}
        </ul>
      )}

      {selectedUser && (
        <div className="overlay">
          <div className="modal">
            <button
              className="close-btn-x"
              onClick={() => setSelectedUser(null)}
            >
              ✕
            </button>
            <img
              src={`https://i.pravatar.cc/150?u=${selectedUser.id}`}
              alt="User"
            />
            <h2>{selectedUser.name}</h2>
            <div className="info-grid">
              <strong>Email:</strong>
              <span>{selectedUser.email}</span>

              <strong>Місто:</strong>
              <span>{selectedUser.address.city}</span>

              <strong>Телефон:</strong>
              <span>{selectedUser.phone}</span>

              <strong>Сайт:</strong>
              <span>{selectedUser.website}</span>

              <strong>Компанія:</strong>
              <span>{selectedUser.company.name}</span>
            </div>
            <button
              className="close-btn"
              onClick={() => {
                setSelectedUser(null);
              }}
            >
              Закрити
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
