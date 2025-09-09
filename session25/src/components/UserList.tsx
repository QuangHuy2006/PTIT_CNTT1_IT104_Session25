import React from "react";
export default function UserList() {
  const users = [
    { id: 0, name: "Nguyen Van A", email: "nva@gmail.com", address: "Hà Nội" },
    { id: 1, name: "Nguyen Van B", email: "nvb@gmail.com", address: "Hà Nội" },
    { id: 2, name: "Nguyen Van C", email: "nvc@gmail.com", address: "Hà Nội" },
  ];
  return (
    <div style={{display: 'flex', flexDirection: "row", justifyContent: "center", alignItems: "center", gap: "30px"}}>
      {users.map((user) => (
        <div style={{display: "flex", flexDirection: "column"}}>
            <div>Id: {user.id}</div>
            <div>Name: {user.name}</div>
            <div>Email: {user.email}</div>
            <div>Address: {user.address}</div>
            <button><a href={`/userDetail/${user.id}`}>Xem chi tiết</a></button>
        </div>
      ))}
    </div>
  );
}
