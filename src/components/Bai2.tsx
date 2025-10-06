import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';

interface Student {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

const API_URL = 'https://jsonplaceholder.typicode.com/users';

const StudentDetail: React.FC<{ student: Student }> = ({ student }) => {
  return (
    <div style={{ padding: '20px', border: '2px solid #ddd', borderRadius: '10px', maxWidth: '800px', margin: '0 auto'}}>
      <h1>Chi tiết sinh viên</h1>
      <p style={{ fontSize: '20px', margin: '15px 0' }}>
        Tên: {student.name}
      </p>
      <p style={{ fontSize: '20px', margin: '15px 0' }}>
        Email: {student.email}
      </p>
      <p style={{ fontSize: '20px', margin: '15px 0' }}>
        Điện thoại: {student.phone}
      </p>
      <p style={{ fontSize: '20px', margin: '15px 0' }}>
        Website: {student.website}
      </p>
      
      <Link to="/bai2" style={{ textDecoration: 'none', color: '#007bff', fontSize: '18px', display: 'block', marginTop: '30px' }}>
        &larr; Quay lại danh sách
      </Link>
    </div>
  );
};

const StudentList: React.FC<{ students: Student[] }> = ({ students }) => {
  return (
    <div style={{ border: '2px solid #ddd', borderRadius: '10px', paddingLeft: '20px', maxWidth: '800px', margin: '0 auto'}}>
      <h1>Danh sách sinh viên</h1>
      <ul style={{ listStyleType: 'none', paddingLeft: '20px' }}>
        {students.map((student) => (
          <li 
            key={student.id} 
            style={{ marginBottom: '10px', fontSize: '18px' }}
          >
            <Link 
              to={`/bai2/${student.id}`} 
              style={{ textDecoration: 'none', color: '#007bff'}}
            >
              {student.name}
            </Link> 
            {' - '}
            {student.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Bai2: React.FC = () => {
  const [students, setStudents] = useState<Student[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const { id } = useParams<{ id: string }>(); 

  const selectedStudentId = id ? parseInt(id) : null;

  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true);
      try {
        const response = await axios.get<Student[]>(API_URL);
        setStudents(response.data);
      } catch (err) {
        console.error('Lỗi khi tải dữ liệu sinh viên:', err);
      } finally {
        setLoading(false);
      }
    };

    if (students === null) {
      fetchStudents();
    }
  }, [students]);


  if (loading) {
    return (
        <div style={{maxWidth: '800px', margin: '0 auto'}}>
            <h1>Danh sách sinh viên</h1>
            <p style={{ fontWeight: 'bold', color: '#007bff'}}>Đang tải...</p>
        </div>
    );
  }
  if (selectedStudentId !== null && students) {
    const student = students.find(s => s.id === selectedStudentId);
    
    if (student) {
      return <StudentDetail student={student} />;
    } else {
      return <div>Không tìm thấy sinh viên có ID: {selectedStudentId}</div>;
    }
  }
  return students ? <StudentList students={students} /> : <div>Không thể tải dữ liệu sinh viên.</div>;
};

export default Bai2;