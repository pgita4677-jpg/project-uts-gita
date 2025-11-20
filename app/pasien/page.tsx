"use client";

import { useEffect, useState } from "react";

export default function PasienList() {
  const [pasien, setPasien] = useState([]);
  const [showForm, setShowForm] = useState(false);

  // INPUT FORM
  const [name, setName] = useState("");
  const [noRm, setNoRm] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  // EDIT MODE
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState<any>(null);

  // =========================
  // 🔹 GET DATA
  // =========================
  async function fetchData() {
    const res = await fetch(
      "https://backend-kmc.siakadpoltekeskmc.ac.id/api/v1/pasien"
    );

    const result = await res.json();

    console.log("RAW RESULT:", result);
    console.log("ISI RESULTS:", result.results);
    console.log("ISI DATA:", result.results?.data);

    if (result?.results?.data && Array.isArray(result.results.data)) {
      setPasien(result.results.data);
    } else {
      setPasien([]);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  // =========================
  // 🔹 POST / PUT SUBMIT
  // =========================
  const handleSubmit = async () => {
    const newData = {
      name,
      no_rm: noRm,
      date_of_birth: dob,
      phone_number: phone,
      address,
    };

    // CREATE
    if (!editMode) {
      await fetch("https://backend-kmc.siakadpoltekeskmc.ac.id/api/v1/pasien", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newData),
      });
    }

    // UPDATE
    if (editMode && editId) {
      await fetch(
        `https://backend-kmc.siakadpoltekeskmc.ac.id/api/v1/pasien/${editId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newData),
        }
      );
    }

    fetchData();
    resetForm();
  };

  // =========================
  // 🔹 DELETE (FULLY FIXED)
  // =========================
  const handleDelete = async (id: any) => {
    console.log("Received ID:", id);

    if (!id) {
      alert("ID pasien tidak ditemukan!");
      return;
    }

    const confirmDelete = confirm("Hapus data pasien?");
    if (!confirmDelete) return;

    await fetch(
      `https://backend-kmc.siakadpoltekeskmc.ac.id/api/v1/pasien/${id}`,
      {
        method: "DELETE",
      }
    );

    fetchData();
  };

  // =========================
  // 🔹 EDIT MODE
  // =========================
  const handleEdit = (item: any) => {
    setShowForm(true);
    setEditMode(true);
    setEditId(item.id); // FIXED: ID BUKAN _id

    setName(item.name);
    setNoRm(item.no_rm);
    setDob(item.date_of_birth);
    setPhone(item.phone_number);
    setAddress(item.address);
  };

  const resetForm = () => {
    setName("");
    setNoRm("");
    setDob("");
    setPhone("");
    setAddress("");
    setEditMode(false);
    setEditId(null);
    setShowForm(false);
  };

  return (
    <div className="p-10">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Pasien List</h1>

        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="bg-yellow-500 text-white px-4 py-2 rounded-md"
        >
          {editMode ? "Edit Pasien" : "ADD New Pasien"}
        </button>
      </div>

      {/* FORM INPUT */}
      {showForm && (
        <div className="bg-white shadow p-5 rounded-md mb-6">
          <div className="grid grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Input Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              type="text"
              placeholder="Input No RM"
              value={noRm}
              onChange={(e) => setNoRm(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              type="date"
              placeholder="Input Date Of Birth"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              type="text"
              placeholder="Input Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              type="text"
              placeholder="Input Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="border p-2 rounded"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="bg-yellow-500 text-white px-4 py-2 rounded-md mt-4"
          >
            {editMode ? "Update" : "Submit"}
          </button>
        </div>
      )}

      {/* TABLE */}
      <div className="bg-white shadow rounded-md overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-3">No</th>
              <th className="p-3">Name</th>
              <th className="p-3">No RM</th>
              <th className="p-3">Date Of Birth</th>
              <th className="p-3">Phone Number</th>
              <th className="p-3">Address</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {pasien.map((item: any, index: number) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="p-3">{index + 1}</td>
                <td className="p-3">{item.name}</td>
                <td className="p-3">{item.no_rm}</td>
                <td className="p-3">{item.date_of_birth}</td>
                <td className="p-3">{item.phone_number}</td>
                <td className="p-3">{item.address}</td>

                <td className="p-3 flex gap-3 justify-center">
                  {/* EDIT */}
                  <button
                    onClick={() => handleEdit(item)}
                    className="text-yellow-600 hover:text-yellow-800"
                  >
                    ✏️
                  </button>

                  {/* DELETE */}
                  <button
                    onClick={() => handleDelete(item.id)} // FIXED: ID
                    className="text-red-600 hover:text-red-800"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}

            {pasien.length === 0 && (
              <tr>
                <td colSpan={7} className="p-4 text-center text-gray-400">
                  No Data Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
