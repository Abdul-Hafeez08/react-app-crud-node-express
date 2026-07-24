import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import toast, { Toaster } from "react-hot-toast";

function Upload() {

    const [users, setUsers] = useState([]);

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");
    const [image, setImage] = useState(null);

    const [editId, setEditId] = useState(null);

    const [errors, setErrors] = useState({});
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);

    const getUsers = async () => {
        try {
            const res = await axios.get("https://api-user-crud-tp5n.onrender.com/users");
            setUsers(res.data);
        } catch (error) {
            toast.error("Failed to load users");
        }
    };

    useEffect(() => {
        getUsers();
    }, []);

    const resetForm = () => {
        setName("");
        setAge("");
        setEmail("");
        setImage(null);
        setEditId(null);
        setErrors({});
        setShowForm(false);
    };

    const saveUser = async () => {

        setErrors({});
        setLoading(true);

        const formData = new FormData();

        formData.append("name", name);
        formData.append("age", age);
        formData.append("email", email);

        if (image) {
            formData.append("image", image);
        }

        try {

            if (editId) {

                await axios.put(
                    `https://api-user-crud-tp5n.onrender.com/updateuser/${editId}`,
                    formData
                );

                toast.success("User updated successfully");

            } else {

                await axios.post(
                    "https://api-user-crud-tp5n.onrender.com/adduser",
                    formData
                );

                toast.success("User added successfully");
            }

            resetForm();
            getUsers();

        } catch (error) {

            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            } else {
                toast.error("Something went wrong");
            }

        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (id) => {

        Swal.fire({
            title: "Delete User?",
            text: "This action cannot be undone",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#64748b",
            confirmButtonText: "Delete"
        }).then(async (result) => {

            if (result.isConfirmed) {

                try {

                    await axios.delete(
                        `https://api-user-crud-tp5n.onrender.com/deleteuser/${id}`
                    );

                    toast.success("User deleted");
                    getUsers();

                } catch (error) {
                    toast.error("Delete failed");
                }
            }
        });
    };

    const editUser = (user) => {

        setShowForm(true);
        setErrors({});
        setEditId(user._id);

        setName(user.name);
        setAge(user.age);
        setEmail(user.email);
    };

    return (

        <div className="min-h-screen bg-linear-to-br from-sky-100 via-indigo-50 to-purple-100 p-6">

            <Toaster position="top-right" />

            <div className="text-center mb-8">

                {/* Top Button */}

                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-slate-700 py-3">
                        User Management
                    </h1>

                    <button
                        onClick={() => {
                            setShowForm(true);
                            setEditId(null);
                            setErrors({});
                            setName("");
                            setAge("");
                            setEmail("");
                            setImage(null);
                        }}
                        className=" px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg transition"
                    >
                        + Add User
                    </button>

                </div>

                {/* Form */}
                {showForm && (
                    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
                        <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-8">

                            <div className="py-3 bg-white/80 backdrop-blur-lg border border-white rounded-3xl shadow-2xl p-8 flex flex-col gap-2.5">

                                <h2 className="text-2xl font-bold text-center text-slate-700">
                                    {editId ? "Update User" : "Add User"}
                                </h2>

                                {/* Name */}
                                <div>
                                    <input
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter Name"
                                        className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                    />

                                    {errors.name && (
                                        <p className="text-red-500 text-sm">{errors.name}</p>
                                    )}
                                </div>

                                {/* Age */}
                                <div>
                                    <input
                                        value={age}
                                        onChange={(e) => setAge(e.target.value)}
                                        placeholder="Enter Age"
                                        className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                    />

                                    {errors.age && (
                                        <p className="text-red-500 text-sm">{errors.age}</p>
                                    )}
                                </div>

                                {/* Email */}
                                <div>
                                    <input
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter Email"
                                        className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                    />

                                    {errors.email && (
                                        <p className="text-red-500 text-sm">{errors.email}</p>
                                    )}
                                </div>

                                {/* File */}
                                <div>
                                    <input
                                        type="file"
                                        onChange={(e) => setImage(e.target.files[0])}
                                        className="w-full p-2
                        file:mr-4 file:py-2 file:px-5
                        file:rounded-xl file:border-0
                        file:bg-indigo-600 file:text-white
                        file:font-semibold
                        hover:file:bg-indigo-700
                        cursor-pointer"
                                    />

                                    {errors.image && (
                                        <p className="text-red-500 text-sm">{errors.image}</p>
                                    )}
                                </div>

                                {/* Preview */}
                                {image && (
                                    <img
                                        src={URL.createObjectURL(image)}
                                        alt="Preview"
                                        className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-indigo-200 shadow-md"
                                    />
                                )}

                                {/* Buttons */}
                                <div className="flex gap-4">
                                    <button
                                        onClick={saveUser}
                                        disabled={loading}
                                        className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg"
                                    >
                                        {loading ? "Saving..." : editId ? "Update User" : "Save User"}
                                    </button>

                                    <button
                                        onClick={resetForm}
                                        className="flex-1 py-3 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700"
                                    >
                                        Cancel
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>
                )}

                {/* Users */}

                <div className="py-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

                    {users.length > 0 ? (

                        users.map((user) => (

                            <div
                                key={user._id}
                                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-300 overflow-hidden border border-slate-100"
                            >

                                {/* Top Gradient */}

                                <div className="h-24 bg-linear-to-r from-indigo-500 via-sky-400 to-cyan-400"></div>

                                {/* Image */}

                                <div className="-mt-12 flex justify-center">

                                    <img
                                        src={user.image}
                                        alt={user.name}
                                        className="w-24 h-24 rounded-full object-cover border-[5px] border-white shadow-lg"
                                    />

                                </div>

                                {/* Content */}

                                <div className="p-6 text-center">

                                    <h2 className="text-xl font-bold text-slate-800">
                                        {user.name}
                                    </h2>

                                    <div className="mt-4 space-y-2 text-sm text-slate-600">

                                        <p className="bg-slate-100 rounded-lg py-2 px-3">
                                            <span className="font-semibold">Age:</span> {user.age}
                                        </p>

                                        <p className="bg-slate-100 rounded-lg py-2 px-3 break-all">
                                            <span className="font-semibold">Email:</span><br />
                                            {user.email}
                                        </p>

                                    </div>

                                    <div className="flex gap-3 mt-6">

                                        <button
                                            onClick={() => editUser(user)}
                                            className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 rounded-xl font-semibold shadow-md transition"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => deleteUser(user._id)}
                                            className="flex-1 bg-rose-500 hover:bg-rose-600 text-white py-2.5 rounded-xl font-semibold shadow-md transition"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))

                    ) : (

                        <div className="col-span-full">

                            <div className="bg-white rounded-3xl shadow-lg p-12 text-center">

                                <h2 className="text-2xl font-bold text-slate-700">
                                    No Users Found
                                </h2>

                                <p className="text-slate-500 mt-2">
                                    Click the <span className="font-semibold text-indigo-600">Add User</span> button to create your first user.
                                </p>

                            </div>

                        </div>

                    )}

                </div>

            </div>

        </div>

    );
}

export default Upload;