import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <svg viewBox="0 0 111 30" data-v-06e75c61="" className="netflix-logo">
            <g id="Netflix-logo" data-v-06e75c61="">
              <path d="M105.06266,14.1723995 L111.949996,0 L105.949999,0 L100.31451,11.4599999 L94.8134934,0 L88.9299016,0 L95.1958143,14.1723995 L88.985291,27.8567582 L95.15236,27.8567582 L101.123833,16.0785692 L106.52742,27.8567582 L112.440874,27.8567582 L105.06266,14.1723995" fill="#E50914"></path>
              <path d="M0.391695502,6.61095601 L3.13516208,20.0151975 L3.13516208,27.8567582 L9.40636744,27.8567582 L9.40636744,20.0151975 L12.1396341,6.61095601 L5.71449541,6.61095601 L5.3254,10.4434969 L3.88688991,10.4434969 L3.50788991,6.61095601 L0.391695502,6.61095601" fill="#E50914"></path>
            </g>
          </svg>
          <span className="title">TV Shows</span>
        </div>
      </div>
    </header>
  )
}

export default Header
