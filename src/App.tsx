import React from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link,
  useLocation 
} from 'react-router-dom';
import Bai1 from './components/Bai1'; 
import Bai2 from './components/Bai2';
import Bai3 from './components/Bai3';

const Navigation: React.FC = () => {
  const location = useLocation();
  
  const linkStyle = { 
    margin: '0 15px', 
    textDecoration: 'none', 
    fontWeight: 'bold',
    color: '#007bff'
  };

  const activeLinkStyle = {
    ...linkStyle,
    color: '#0056b3', 
    borderBottom: '2px solid #007bff',
    paddingBottom: '2px'
  }
  
  const getLinkStyle = (path: string) => {
    return location.pathname === path ? activeLinkStyle : linkStyle;
  }
  return (
    <nav style={{ padding: '15px 0', borderBottom: '2px solid #ddd', marginBottom: '20px' }}>
      <Link to="/" style={getLinkStyle('/')}>Trang chủ</Link>
      <Link to="/bai1" style={getLinkStyle('/bai1')}>Bài 1</Link>
      <Link to="/bai2" style={getLinkStyle('/bai2')}>Bài 2</Link>
      <Link to="/bai3" style={getLinkStyle('/bai3')}>Bài 3</Link>
    </nav>
  );
};

const AppContent: React.FC = () => {
  return (
    <div style={{ padding: '20px', maxWidth: '1200px'}}>
      <Navigation />

      <Routes>
        <Route 
          path="/" 
          element={
          <div style={{ border: '2px solid #ddd', borderRadius: '10px', padding: '20px', maxWidth: '800px', margin: '0 auto'}}>
            <h2>Bài thực hành 02:</h2>
            <p>- Mục tiêu: Áp dụng các kiến thức liên quan đến React trong lập trình web: Props, State, Lifecycle, Axios, Typescript, React-Router</p>
            <p>- Thời gian làm bài từ: 08h15 đến 11h45, sinh viên tạo repo trên Github, đặt tên là TH02_Mã sinh viên, vd: TH02_B24DCCC014</p>
            <p>- Sinh viên push code lên github và add thầy vào repo (tài khoản github: thanhpq@ptit.edu.vn)</p>
            <h3>Bài 1: Ứng dụng thời tiết</h3>
            <p>- Sinh viên sử dụng axios để lấy dữ liệu qua địa chỉ https://wttr.in/tenThanhPho?format=j1, trong đó tenThanhPho là tên thành phố do người dùng nhập vào</p>
            <h3>Bài 2: Ứng dụng danh sách sinh viên</h3>
            <p>- Sinh viên sử dụng axios để lấy dữ liệu danh sách sinh viên qua địa chỉ https://jsonplaceholder.typicode.com/users</p>
            <h3>Bài 3: Ứng dụng xem tin tức</h3>
            <p>- Sinh viên sử dụng axios để lấy dữ liệu tin tức qua địa chỉ https://api.spaceflightnewsapi.net/v4/articles?limit=10</p>
            <h3>Yêu cầu: </h3>
            <p>Toàn bộ bài sử dụng typescript, bắt buộc sử dụng các thư viện: axios, react-router-dom, cả 3 bài trong cùng 1 project, mỗi bài là một component</p>
          </div>
        } />

        <Route path="/bai1" element={<Bai1 />} /> 
        <Route path="/bai2" element={<Bai2 />} />
        <Route path="/bai2/:id" element={<Bai2 />} />
        <Route path="/bai3" element={<Bai3/>} />
  
      </Routes>
    </div>
  );
};

const App: React.FC = () => {
    return (
        <Router>
            <AppContent />
        </Router>
    );
};

export default App;