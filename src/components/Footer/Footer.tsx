import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <div className="card text-center">
        <div className="card-body">
          <h5 className="card-title">
            FPT Cao Đẳng - Trịnh Văn Bô Số 1 P. Trịnh Văn Bô, Xuân Phương, Nam
            Từ Liêm, Hà Nội 100000, Vietnam
          </h5>
          <p className="card-text">Hotline: 0369 312 858.</p>
          <NavLink
            to="https://www.facebook.com/profile.php?id=100030216102052"
            className="btn btn-info"
          >
            Page Của Chúng Mình
          </NavLink>
        </div>
        <div className="card-footer">
          <p>Thank you for supporting our tea shop!</p>
          <p>Copyright © 2024 Công ty Cổ phần Thương mại Dịch vụ We Are One.</p>
        </div>
      </div>
    </>
  );
};

export default Footer;
