import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header = () => {
  const clickingLogout = () => {
    Cookies.remove('jwt_token')
  }

  return (
    <div className="header-main">
      <div className="main-card">
        <Link to="/">
          <img
            src="https://res.cloudinary.com/dqpfewfrh/image/upload/v1753589903/Logo_2_z8ro9k.png"
            className="login-logo"
            alt="website logo"
          />
        </Link>
      </div>
      <ul className="right-content">
        <li className="li-style">
          <Link to="/" className="linkedText">
            Home
          </Link>
        </li>

        <li className="li-style">
          <Link to="/cart">Cart</Link>
        </li>

        <li className="li-style">
          <Link to="/login" className="logout-style">
            <img
              src="https://res.cloudinary.com/dqpfewfrh/image/upload/v1753617536/logout_ul5k1d.png"
              alt=""
            />
            <button type="button" onClick={clickingLogout}>
              Logout
            </button>
          </Link>
        </li>
      </ul>
    </div>
  )
}
export default withRouter(Header)
