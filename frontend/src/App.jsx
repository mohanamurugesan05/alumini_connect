import { BrowserRouter, Link, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import Profile from './components/module2/profile/Profile'
import Directory from './components/module2/directory/Directory'
import collegeLogo from './assets/college-logo.jpeg'
import collegeEmblem from './assets/college-emblem.png'
import snrLogo from './assets/snr-logo.png'
import './App.css'

const currentYear = new Date().getFullYear()

const modules = [
  {
    title: 'Registration and Login',
    description: 'A clear entry point for alumni and authorised college representatives.',
  },
  {
    title: 'Profile and Directory',
    description: 'A structured way to discover alumni by their experience and interests.',
  },
  {
    title: 'Networking and Connections',
    description: 'Space for members to stay in touch and build professional relationships.',
  },
  {
    title: 'College Community Feed',
    description: 'A shared place for institutional updates and alumni news.',
  },
  {
    title: 'Business Collaboration',
    description: 'A path for exploring relevant connections between alumni enterprises and college needs.',
  },
  {
    title: 'AI-Based Features',
    description: 'A future direction for assisting discovery and surfacing relevant opportunities.',
  },
  {
    title: 'Admin Dashboard',
    description: 'Administrative tools intended to support oversight of the community.',
  },
  {
    title: 'Events and Workshops',
    description: 'A home for college events, alumni gatherings and learning opportunities.',
  },
]

const homeHighlights = [
  {
    number: '01',
    title: 'Alumni Directory',
    description: 'Find fellow graduates and reconnect across years, departments and careers.',
  },
  {
    number: '02',
    title: 'Networking',
    description: 'Build lasting professional relationships and share knowledge with the community.',
  },
  {
    number: '03',
    title: 'Business Collaboration',
    description: 'Explore connections between alumni expertise, enterprises and college needs.',
  },
  {
    number: '04',
    title: 'AI-Based Matching',
    description: 'A future direction for helping surface relevant connections for human review.',
  },
  {
    number: '05',
    title: 'Events',
    description: 'Stay informed about alumni gatherings, college events and shared learning.',
  },
]

const communityPlatformHighlights = [
  {
    number: '01',
    title: 'Alumni Directory',
    description: 'Discover and connect with graduates.',
  },
  {
    number: '02',
    title: 'Networking',
    description: 'Build meaningful professional connections.',
  },
  {
    number: '03',
    title: 'Business Collaboration',
    description: 'Connect alumni businesses with college opportunities.',
  },
  {
    number: '04',
    title: 'AI-Based Matching',
    description: 'Find relevant alumni expertise and opportunities.',
  },
  {
    number: '05',
    title: 'Events & Workshops',
    description: 'Stay informed about alumni-related events.',
  },
]

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Platform', to: '/platform' },
  { label: 'Collaboration', to: '/collaboration' },
]

function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="AlumniConnect home">
          <img className="college-emblem" src={collegeEmblem} alt="Sri Ramakrishna College emblem" />
          <span className="brand-name">
            <strong>Sri Ramakrishna</strong>
            <span>College of Arts &amp; Science for Women</span>
          </span>
        </Link>

        <ul className="nav-links">
  {navigation.map((item) => (
    <li key={item.to}>
      <NavLink
        to={item.to}
        end={item.to === '/'}
        className={({ isActive }) => (isActive ? 'active' : undefined)}
      >
        {item.label}
      </NavLink>
    </li>
  ))}

  <li>
    <NavLink to="/profile">My Profile</NavLink>
  </li>

  <li>
    <NavLink to="/directory">Alumni Directory</NavLink>
  </li>
</ul>

        <div className="header-right">
          <img className="snr-emblem" src={snrLogo} alt="SNR Trust logo" />
          <div className="header-actions">
            <Link className="header-login" to="/login">Login</Link>
            <Link className="header-register" to="/register">Alumni Registration</Link>
          </div>
        </div>
      </nav>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-identity">
          <Link className="brand footer-brand" to="/" aria-label="AlumniConnect home">
            <img src={collegeEmblem} alt="" />
            <span className="brand-name">
              <strong>Sri Ramakrishna</strong>
              <span>College of Arts &amp; Science for Women</span>
            </span>
          </Link>
          <p>One college. One connected community.</p>
        </div>
        <div className="footer-links">
          <strong>Explore</strong>
          <Link to="/about">About the institution</Link>
          <Link to="/platform">Platform overview</Link>
          <Link to="/collaboration">Alumni collaboration</Link>
        </div>
        <div className="footer-links footer-contact">
          <strong>College</strong>
          <span>Sri Ramakrishna College of Arts &amp; Science for Women</span>
          <span>Coimbatore, Tamil Nadu</span>
          <Link to="/login">Member login <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {currentYear} AlumniConnect</span>
        <span>For alumni and authorised college representatives</span>
        <Link to="/register">Alumni registration</Link>
      </div>
    </footer>
  )
}

function SiteLayout() {
  const { pathname } = useLocation()

  return (
    <div className={`site-shell${pathname === '/' ? ' home-shell' : ''}`}>
      <SiteHeader />
      <main className="site-main">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}

function PageIntro({ eyebrow, title, description }) {
  return (
    <header className="page-intro">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  )
}

function HomePage() {
  return (
    <div className="home-page">
      <section className="home-welcome">
        <div className="home-welcome-copy">
          <span className="eyebrow"><span className="eyebrow-line" /> CONNECT · COLLABORATE · GROW</span>
          <h1>Where every connection carries us forward.</h1>
          <p>
            A dedicated alumni community for Sri Ramakrishna College of Arts
            &amp; Science for Women—bringing graduates and the institution
            together through shared experience, meaningful relationships and
            opportunities to contribute.
          </p>
          <div className="home-welcome-actions">
            <Link className="button button-primary" to="/register">Join the alumni community <span aria-hidden="true">↗</span></Link>
            <Link className="button button-secondary" to="/platform">Explore the platform</Link>
          </div>
          <span className="home-welcome-note">A public introduction to the college alumni platform</span>
        </div>
        <aside className="home-welcome-panel">
          <span className="home-panel-label">SRI RAMAKRISHNA COLLEGE</span>
          <p className="home-panel-title">One institution.<br /><em>Many journeys.</em></p>
          <div className="home-panel-divider" />
          <p className="home-panel-caption">A community shaped by learning, strengthened by connection.</p>
        </aside>
      </section>

      <section className="home-about content-wrap" id="about">
        <div className="home-section-heading">
          <h2>A lifelong connection with our graduates.</h2>
        </div>
        <div className="home-about-copy">
          <p>
            The relationship between Sri Ramakrishna College of Arts &amp;
            Science for Women and its graduates continues beyond graduation.
            AlumniConnect offers a place to stay connected, share experience
            and remain part of the college community throughout life.
          </p>
        </div>
      </section>

      <section className="home-community">
        <div className="content-wrap home-community-inner">
          <div className="home-community-intro">
            <span className="eyebrow">ALUMNI COMMUNITY</span>
            <h2>Connection that continues.</h2>
            <p>A shared space for alumni to stay engaged with one another and the college.</p>
          </div>
          <ul className="home-community-points">
            <li><span>01</span>Stay connected with fellow alumni.</li>
            <li><span>02</span>Share professional knowledge and experience.</li>
            <li><span>03</span>Build meaningful connections.</li>
            <li><span>04</span>Support the college and future opportunities.</li>
          </ul>
        </div>
      </section>

      <section className="home-platform-preview">
        <div className="content-wrap">
          <div className="home-platform-preview-heading">
            <span className="eyebrow">PLATFORM HIGHLIGHTS</span>
            <h2>Ways to stay connected.</h2>
          </div>
          <div className="home-platform-preview-grid">
            {communityPlatformHighlights.map((feature) => (
              <article className="home-platform-preview-card" key={feature.number}>
                <span>{feature.number}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-network">
        <div className="content-wrap home-network-inner">
          <div>
            <span className="eyebrow">THE ALUMNI NETWORK</span>
            <h2>Stay connected to the people and place that shaped your journey.</h2>
          </div>
          <div className="home-network-copy">
            <p>
              From reconnecting with fellow graduates to sharing experience
              with the institution, the network offers a focused place for
              alumni relationships to grow across generations.
            </p>
            <Link className="home-text-link" to="/login">Visit the member portal <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="home-highlights content-wrap" id="platform">
        <div className="home-highlights-heading">
          <div className="home-section-heading">
            <span className="eyebrow">PLATFORM HIGHLIGHTS</span>
            <h2>Connection, made more meaningful.</h2>
          </div>
          <p>Purposeful features to support a stronger college alumni community.</p>
        </div>
        <div className="home-highlights-grid">
          {homeHighlights.map((highlight) => (
            <article className="home-highlight-card" key={highlight.number}>
              <span>{highlight.number}</span>
              <h3>{highlight.title}</h3>
              <p>{highlight.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-stories">
        <div className="content-wrap">
          <div className="home-stories-heading">
            <div className="home-section-heading">
              <span className="eyebrow">ALUMNI SUCCESS STORIES</span>
              <h2>Every journey has something to share.</h2>
            </div>
            <p>
              A space to celebrate alumni career journeys, enterprise and
              contributions as stories are shared by the community.
            </p>
          </div>
          <div className="home-story-topics">
            <article><span>01</span><h3>Career journeys</h3><p>Milestones and lessons from paths shaped over time.</p></article>
            <article><span>02</span><h3>Ideas into enterprise</h3><p>Alumni ventures, creativity and professional initiative.</p></article>
            <article><span>03</span><h3>Knowledge given back</h3><p>Mentorship and experience shared with the college community.</p></article>
          </div>
          <p className="home-story-note">Stories will be featured as alumni contributions are shared and approved.</p>
        </div>
      </section>

      <section className="home-join">
        <div className="content-wrap home-join-inner">
          <div>
            <span className="eyebrow">YOUR COMMUNITY IS HERE</span>
            <h2>Let’s keep the connection growing.</h2>
            <p>Join fellow alumni in a community rooted in shared experience and a lasting bond with the college.</p>
          </div>
          <div className="home-join-actions">
            <Link className="button button-light" to="/register">Alumni registration <span aria-hidden="true">↗</span></Link>
            <Link className="home-join-login" to="/login">Already a member? Login</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

function AboutPage() {
  return (
    <div className="page-content">
      <PageIntro
        eyebrow="ABOUT THE INSTITUTION"
        title="Rooted in learning. Connected through community."
        description="Sri Ramakrishna College of Arts & Science for Women, Coimbatore, brings together a community whose connection can continue well beyond the classroom."
      />
      <section className="about-story content-wrap">
        <div className="about-story-copy">
          <span className="eyebrow">A SHARED FOUNDATION</span>
          <h2>A place to learn, grow and stay connected.</h2>
          <p>
            The AlumniConnect initiative is designed to honour the enduring
            relationship between the college and its graduates. It offers a
            considered space for alumni and authorised college representatives
            to remain in touch, exchange perspectives and explore ways to
            contribute to the community.
          </p>
          <p>
            Rather than a general social network, the platform is focused on
            alumni connection and institution-led engagement.
          </p>
        </div>
        <aside className="institution-note">
          <img src={collegeLogo} alt="Sri Ramakrishna College of Arts & Science for Women" />
          <span className="eyebrow">SRI RAMAKRISHNA COLLEGE</span>
          <p>Arts &amp; Science for Women</p>
          <small>Coimbatore, Tamil Nadu</small>
        </aside>
      </section>
      <section className="values-section">
        <div className="content-wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE COMMUNITY IN PRACTICE</span>
              <h2>Connection with purpose.</h2>
            </div>
          </div>
          <div className="value-grid">
            <article><span>01</span><h3>Shared learning</h3><p>Keep experience and perspectives circulating across generations of graduates.</p></article>
            <article><span>02</span><h3>Meaningful belonging</h3><p>Make it easier for alumni to remain part of the life and conversations of their college.</p></article>
            <article><span>03</span><h3>Thoughtful contribution</h3><p>Support opportunities for alumni to engage with the institution in ways that fit their experience.</p></article>
          </div>
        </div>
      </section>
    </div>
  )
}

function PlatformPage() {
  return (
    <div className="page-content">
      <PageIntro
        eyebrow="PLATFORM OVERVIEW"
        title="A focused space for alumni connection."
        description="The platform is organised around the relationships, information and opportunities that help an institutional alumni community stay engaged."
      />
      <section className="platform-section content-wrap">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PLATFORM SCOPE</span>
            <h2>Eight connected areas.</h2>
          </div>
          <p>These modules describe the platform’s intended scope; availability depends on implementation and authorised access.</p>
        </div>
        <div className="module-grid">
          {modules.map((module, index) => (
            <article className="module-card" key={module.title}>
              <span className="module-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <span className="module-rule" />
            </article>
          ))}
        </div>
      </section>
      <section className="platform-access">
        <div className="content-wrap platform-access-inner">
          <div>
            <span className="eyebrow">CONTROLLED PARTICIPATION</span>
            <h2>For alumni and authorised roles.</h2>
          </div>
          <p>General students are not platform users. Student access is limited to designated coordinators; other roles are alumni, staff coordinators, HODs, the Principal and Admin.</p>
        </div>
      </section>
    </div>
  )
}

function CollaborationPage() {
  return (
    <div className="page-content">
      <PageIntro
        eyebrow="ALUMNI COLLABORATION"
        title="Experience and enterprise, in service of shared goals."
        description="A dedicated space to explore how alumni expertise and businesses may connect with institutional needs."
      />
      <section className="collaboration-page-section content-wrap">
        <div className="collaboration-intro">
          <span className="eyebrow">ALUMNI × INSTITUTION</span>
          <h2>Partnership starts with understanding what each side can offer.</h2>
          <p>
            Alumni may bring professional experience, specialist knowledge or
            business capabilities. The college may have requirements that
            could benefit from those connections. This page describes an
            intended pathway for exploring that common ground—not a live
            matching or procurement service.
          </p>
        </div>
        <div className="collaboration-flow">
          <article>
            <span className="flow-letter">A</span>
            <div><h3>Alumni contribution</h3><p>Experience, mentorship, enterprise and professional perspective.</p></div>
          </article>
          <div className="flow-join"><span>SHARED PURPOSE</span></div>
          <article>
            <span className="flow-letter flow-letter-gold">S</span>
            <div><h3>Institutional needs</h3><p>Knowledge, resources, engagement and opportunities to collaborate.</p></div>
          </article>
        </div>
      </section>
      <section className="collaboration-principles">
        <div className="content-wrap">
          <span className="eyebrow">A HUMAN-LED APPROACH</span>
          <h2>Useful discovery. Thoughtful decisions.</h2>
          <div className="principle-grid">
            <p><strong>01 / Discover</strong><br />Bring relevant expertise and institutional requirements into view.</p>
            <p><strong>02 / Connect</strong><br />Give authorised participants a clear starting point for conversation.</p>
            <p><strong>03 / Decide together</strong><br />Any partnership is evaluated and agreed by the people involved.</p>
          </div>
          <p className="future-note">AI-assisted discovery is a possible future direction, not a currently available service.</p>
        </div>
      </section>
      <div className="collaboration-cta">
        <Link className="button button-primary" to="/login">Member login <span aria-hidden="true">↗</span></Link>
        <Link className="button button-secondary" to="/register">Alumni registration</Link>
      </div>
    </div>
  )
}

function NotFoundPage() {
  return (
    <section className="not-found content-wrap">
      <span className="eyebrow">PAGE NOT FOUND</span>
      <h1>This page isn’t available.</h1>
      <p>The address may have changed, or the page may not exist.</p>
      <Link className="button button-primary" to="/">Return home</Link>
    </section>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/platform" element={<PlatformPage />} />
          <Route path="/collaboration" element={<CollaborationPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/directory" element={<Directory />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
