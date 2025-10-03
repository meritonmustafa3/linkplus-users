import React, { useEffect } from "react";
import SearchUsers from "./SearchUsers";
import "./AddUser.css";
import Card from "./components/Card";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  selectUsers,
  selectUsersStatus,
  selectUsersError,
} from "./store/userSlice";

export default function UsersList() {
  const dispatch = useDispatch();
  const users = useSelector(selectUsers);
  const status = useSelector(selectUsersStatus);
  const error = useSelector(selectUsersError);

  useEffect(() => {
    if (status === "idle") dispatch(fetchUsers());
  }, [status, dispatch]);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "failed") return <p>Error: {error}</p>;

  return (
    <div>
      <div className="card-container">
        {users.map((user) => (
          <Link key={user.id} state={{ user }} to={`/user/${user.id}`}>
            <Card name={user.name} email={user.email} company={user.company} />
          </Link>
        ))}
      </div>
      <h2>User List</h2>

      <SearchUsers data={users} />
    </div>
  );
}
