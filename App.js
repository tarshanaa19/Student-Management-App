import React, { useState } from 'react';
import { UserPlus, Edit2, Trash2, Save, X } from 'lucide-react';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Tarshanaa', email: 'tarshanaa19@gmail.com', grade: 'A', course: 'Computer Science' },
    { id: 2, name: 'Viji', email: 'viji12@gmail.com', grade: 'B+', course: 'Mathematics' },
  ]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    grade: '',
    course: ''
  });

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.grade || !formData.course) {
      alert('Please fill all fields');
      return;
    }

    if (editingId) {
      setStudents(students.map(student => 
        student.id === editingId ? { ...formData, id: editingId } : student
      ));
      setEditingId(null);
    } else {
      const newStudent = {
        ...formData,
        id: Date.now()
      };
      setStudents([...students, newStudent]);
    }

    setFormData({ name: '', email: '', grade: '', course: '' });
    setShowForm(false);
  };

  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      grade: student.grade,
      course: student.course
    });
    setEditingId(student.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  const handleCancel = () => {
    setFormData({ name: '', email: '', grade: '', course: '' });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8">
            <h1 className="text-3xl font-bold text-white mb-2">Student Management System</h1>
            <p className="text-blue-100">Manage your students efficiently</p>
          </div>
          <div className="p-6 border-b">
            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md"
              >
                <UserPlus size={20} />
                Add New Student
              </button>
            )}
          </div>
          {showForm && (
            <div className="p-6 bg-gray-50 border-b">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">
                {editingId ? 'Edit Student' : 'Add New Student'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter student name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="student@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Grade</label>
                  <input
                    type="text"
                    name="grade"
                    value={formData.grade}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="A, B+, etc."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Course</label>
                  <input
                    type="text"
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Course name"
                  />
                </div>
                <div className="md:col-span-2 flex gap-3">
                  <button
                    onClick={handleSubmit}
                    className="flex items-center gap-2 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Save size={18} />
                    {editingId ? 'Update' : 'Save'}
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-500 transition-colors"
                  >
                    <X size={18} />
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Students List ({students.length})
            </h2>
            {students.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg">No students found. Add your first student!</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-100 border-b">
                      <th className="text-left p-4 font-semibold text-gray-700">Name</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Email</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Grade</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Course</th>
                      <th className="text-center p-4 font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr key={student.id} className="border-b hover:bg-gray-50 transition-colors">
                        <td className="p-4 font-medium text-gray-900">{student.name}</td>
                        <td className="p-4 text-gray-600">{student.email}</td>
                        <td className="p-4">
                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                            {student.grade}
                          </span>
                        </td>
                        <td className="p-4 text-gray-600">{student.course}</td>
                        <td className="p-4">
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => handleEdit(student)}
                              className="p-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
                              title="Edit"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button
                              onClick={() => handleDelete(student.id)}
                              className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;