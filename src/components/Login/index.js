import {Component} from 'react'

import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    type: true,
    err: '',
    showError: false,
  }

  setusername = event => {
    this.setState({username: event.target.value})
  }

  setpassword = event => {
    this.setState({password: event.target.value})
  }

  clickCheck = () => {
    this.setState(prev => ({type: !prev.type}))
  }

  getDataSuccess = token => {
    Cookies.set('jwt_token', token, {expires: 30})

    const {history} = this.props
    history.replace('/')
  }

  getFailure = err => {
    this.setState({showError: true, err})
  }

  loginClick = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const url = 'https://apis.ccbp.in/login'
    const passedCredentials = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(passedCredentials),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.getDataSuccess(data.jwt_token)
    } else {
      this.getFailure(data.error_msg)
    }
  }

  render() {
    const {username, password, type, showError, err} = this.state

    const typeOfShow = type ? 'password' : 'text'
    return (
      <div className="login-main">
        <div className="login-card">
          <div>
            <img
              src="https://res.cloudinary.com/dqpfewfrh/image/upload/v1753589903/Logo_2_z8ro9k.png"
              className="login-logo"
              alt=""
            />
            <form className="card-inside" onSubmit={this.loginClick}>
              <div className="user-section">
                <label htmlFor="user">USERNAME</label>
                <div className="input-style">
                  <img
                    src="https://res.cloudinary.com/dqpfewfrh/image/upload/v1753594333/profile-circle_mvetcf.png"
                    alt=""
                    className="logo-image"
                  />
                  <input
                    id="user"
                    type="text"
                    className="style"
                    value={username}
                    onChange={this.setusername}
                  />
                </div>
              </div>

              <div className="user-section">
                <label htmlFor="pass">Password</label>
                <div className="input-style">
                  <img
                    src="https://res.cloudinary.com/dqpfewfrh/image/upload/v1753590949/Group_14_ude8hm.png"
                    alt="login website logo"
                    className="logo-image"
                  />
                  <input
                    id="pass"
                    type={typeOfShow}
                    className="style"
                    value={password}
                    onChange={this.setpassword}
                  />
                </div>
              </div>
              <div className="pass">
                <input
                  type="checkbox"
                  id="check"
                  className="check-box-style"
                  onChange={this.clickCheck}
                />
                <label htmlFor="check" className="show-pass">
                  Show Password
                </label>
              </div>

              <button className="green" type="submit" onClick={this.clickShow}>
                Login
              </button>
              {showError && <p className="errorMsg">{err}</p>}
            </form>
          </div>
        </div>
      </div>
    )
  }
}
export default Login
