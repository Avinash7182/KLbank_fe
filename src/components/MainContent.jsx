import { Account } from "./Account";
import React, { useEffect, useState } from "react";

export const MainContent = ({ users = [], editingUser, setEditingUser, setEditModal, setDeleteUser }) => {
  const [isCurrentUserAdmin, setIsCurrentUserAdmin] = useState(false);

  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("currentUser"));
    // ✅ safely check before accessing
    if (localUser && localUser.isAdmin) {
      setIsCurrentUserAdmin(true);
    } else {
      setIsCurrentUserAdmin(false);
    }
  }, []); // ✅ only run once, not every render

  // ✅ fallback UI if users list is empty or undefined
  if (!Array.isArray(users) || users.length === 0) {
    return (
      <section id="main-content" style={{ textAlign: "center", marginTop: "40px" }}>
        <h2>No accounts available</h2>
        <p>Please create a new account.</p>
      </section>
    );
  }

  // ✅ safe map
  const bankAccounts = users.map((user, index) => (
    <Account
      key={index}
      index={index}
      fullname={user.fullname || "Unknown"}
      type={user.type || "Savings"}
      isAdmin={isCurrentUserAdmin}
      accountNumber={user.number || "N/A"}
      balance={user.balance ?? 0}
      editingUser={editingUser}
      setEditingUser={setEditingUser}
      setEditModal={setEditModal}
      setDeleteUser={setDeleteUser}
    />
  ));

  return <section id="main-content">{bankAccounts}</section>;
};
