import { useParams } from "react-router-dom";

export default function UserDetail() {
  const index = useParams();
  console.log("id: ", window.location.pathname.split("/")[2]);
  console.log("index: ", Number(index.userId));
  const users = [
    { id: 1, name: "Nguyen Van A", email: "nva@gmail.com", address: "Hà Nội" },
    { id: 2, name: "Nguyen Van B", email: "nvb@gmail.com", address: "Hà Nội" },
    { id: 3, name: "Nguyen Van C", email: "nvc@gmail.com", address: "Hà Nội" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div>Id: {users[Number(index.userId)].id}</div>
      <div>Name: {users[Number(index.userId)].name}</div>
      <div>Email: {users[Number(index.userId)].email}</div>
      <div>Address: {users[Number(index.userId)].address}</div>
    </div>
  );
}
