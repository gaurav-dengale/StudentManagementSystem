import { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Edit2, Trash2, Search, User, BookOpen } from "lucide-react";

function Dashboard() {
    const [students, setStudents] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentStudent, setCurrentStudent] = useState({
        stdname: "",
        stdbranch: "",
    });
    const [isEditMode, setIsEditMode] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    // Fetch Students
    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await axios.get("/get");
            setStudents(response.data);
        } catch (error) {
            console.error("Error fetching students:", error);
        }
    };

    // Add Student
    const handleAdd = async () => {
        try {
            await axios.post("/add", currentStudent);
            fetchStudents();
            closeModal();
        } catch (error) {
            console.error("Error adding student:", error);
        }
    };

    // Update Student
    const handleUpdate = async () => {
        try {
            await axios.put(`/update/${currentStudent.stdid}`, currentStudent);
            fetchStudents();
            closeModal();
        } catch (error) {
            console.error("Error updating student:", error);
        }
    };

    // Delete Student
    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            try {
                await axios.delete(`/delete/${id}`);
                fetchStudents();
            } catch (error) {
                console.error("Error deleting student:", error);
            }
        }
    };

    // Modal Handlers
    const openAddModal = () => {
        setIsEditMode(false);
        setCurrentStudent({ stdname: "", stdbranch: "" });
        setIsModalOpen(true);
    };

    const openEditModal = (student) => {
        setIsEditMode(true);
        setCurrentStudent(student);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentStudent({ stdname: "", stdbranch: "" });
    };

    // Filter Students
    const filteredStudents = students.filter((student) =>
        student.stdname.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="app-container">
            {/* Header */}
            <header className="header glass">
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", flex: 1 }}>
                    <div className="search-bar">
                        <Search className="search-icon" size={20} />
                        <input
                            type="text"
                            placeholder="Search students..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                            style={{
                                background: "transparent",
                                border: "none",
                                color: "white",
                                marginLeft: "0.5rem",
                                fontSize: "1rem",
                            }}
                        />
                    </div>
                </div>
                <h1 className="title" style={{ textAlign: 'center', flex: 1 }}>Student Manager</h1>
                <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={openAddModal} className="add-btn">
                        <Plus size={20} /> Add Student
                    </button>
                </div>

            </header>

            {/* Student Grid */}
            <main className="student-grid">
                {filteredStudents.length > 0 ? (
                    filteredStudents.map((student) => (
                        <div key={student.stdid} className="student-card glass">
                            <div className="student-info">
                                <h3>{student.stdname}</h3>
                                <p>
                                    <User size={16} /> ID: {student.stdid}
                                </p>
                                <p>
                                    <BookOpen size={16} /> {student.stdbranch}
                                </p>
                            </div>
                            <div className="card-actions">
                                <button
                                    onClick={() => openEditModal(student)}
                                    className="icon-btn edit"
                                    title="Edit"
                                >
                                    <Edit2 size={18} />
                                </button>
                                <button
                                    onClick={() => handleDelete(student.stdid)}
                                    className="icon-btn delete"
                                    title="Delete"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="empty-state glass">
                        {searchQuery ? "No students match your search." : "No students found. Add one to get started!"}
                    </div>
                )}
            </main>

            {/* Modal */}
            {isModalOpen && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{isEditMode ? "Edit Student" : "Add New Student"}</h2>
                            <button onClick={closeModal} className="close-btn">
                                &times;
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    value={currentStudent.stdname}
                                    onChange={(e) =>
                                        setCurrentStudent({ ...currentStudent, stdname: e.target.value })
                                    }
                                    placeholder="e.g. John Doe"
                                    autoFocus
                                />
                            </div>
                            <div className="form-group">
                                <label>Branch / Department</label>
                                <input
                                    type="text"
                                    value={currentStudent.stdbranch}
                                    onChange={(e) =>
                                        setCurrentStudent({ ...currentStudent, stdbranch: e.target.value })
                                    }
                                    placeholder="e.g. Computer Science"
                                />
                            </div>
                            <div className="form-actions">
                                <button onClick={closeModal} className="btn-secondary">
                                    Cancel
                                </button>
                                <button
                                    onClick={isEditMode ? handleUpdate : handleAdd}
                                    className="btn-primary"
                                >
                                    {isEditMode ? "Save Changes" : "Create Student"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Dashboard;
