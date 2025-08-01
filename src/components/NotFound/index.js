import './index.css'

const NotFound = () => (
  <div className="notfound-page">
    <div className="notfound-subpage">
      <img
        src="https://res.cloudinary.com/dqpfewfrh/image/upload/v1753843556/Group_7520_iiflh4.png"
        alt="not found"
      />
      <div className="sub-notfound">
        <h1 className="notfound-head">Page Not Found.</h1>
        <p className="notfound-para">
          We are sorry, the page you requested could not be found.
        </p>
      </div>
    </div>
  </div>
)
export default NotFound
