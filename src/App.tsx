import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import './style.css'

function TopNav() {
  const location = useLocation()

  const currentPath = location.pathname

  return (
    <header className="kn-shell">
      <div className="kn-shell-top">
        <div className="kn-brand">AI Resume Builder</div>
        <nav className="kn-nav">
          <Link to="/" className={currentPath === '/' ? 'kn-nav-link active' : 'kn-nav-link'}>
            Home
          </Link>
          <Link
            to="/builder"
            className={currentPath === '/builder' ? 'kn-nav-link active' : 'kn-nav-link'}
          >
            Builder
          </Link>
          <Link
            to="/preview"
            className={currentPath === '/preview' ? 'kn-nav-link active' : 'kn-nav-link'}
          >
            Preview
          </Link>
          <Link
            to="/proof"
            className={currentPath === '/proof' ? 'kn-nav-link active' : 'kn-nav-link'}
          >
            Proof
          </Link>
        </nav>
        <div className="kn-status-pill">Premium Track</div>
      </div>
    </header>
  )
}

function HomePage() {
  const navigate = useNavigate()

  return (
    <main className="kn-main-centered">
      <section className="kn-panel">
        <h1 className="kn-headline">Build a Resume That Gets Read.</h1>
        <p className="kn-subtitle">
          A calm, focused workspace to shape a clean, skimmable resume for modern hiring pipelines.
        </p>
        <button className="kn-primary-button" onClick={() => navigate('/builder')}>
          Start Building
        </button>
      </section>
    </main>
  )
}

type EducationEntry = {
  id: string
  school: string
  degree: string
  period: string
}

type ExperienceEntry = {
  id: string
  company: string
  role: string
  period: string
}

type ProjectEntry = {
  id: string
  name: string
  description: string
}

function BuilderPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [location, setLocation] = useState('')
  const [summary, setSummary] = useState('')

  const [education, setEducation] = useState<EducationEntry[]>([])
  const [experience, setExperience] = useState<ExperienceEntry[]>([])
  const [projects, setProjects] = useState<ProjectEntry[]>([])

  const [skills, setSkills] = useState('')
  const [github, setGithub] = useState('')
  const [linkedin, setLinkedin] = useState('')

  useEffect(() => {
    const stored = window.localStorage.getItem('resumeBuilderData')
    if (!stored) return
    try {
      const parsed = JSON.parse(stored) as {
        name?: string
        email?: string
        phone?: string
        location?: string
        summary?: string
        education?: EducationEntry[]
        experience?: ExperienceEntry[]
        projects?: ProjectEntry[]
        skills?: string
        github?: string
        linkedin?: string
      }

      if (parsed.name) setName(parsed.name)
      if (parsed.email) setEmail(parsed.email)
      if (parsed.phone) setPhone(parsed.phone)
      if (parsed.location) setLocation(parsed.location)
      if (parsed.summary) setSummary(parsed.summary)
      if (parsed.education) setEducation(parsed.education)
      if (parsed.experience) setExperience(parsed.experience)
      if (parsed.projects) setProjects(parsed.projects)
      if (parsed.skills) setSkills(parsed.skills)
      if (parsed.github) setGithub(parsed.github)
      if (parsed.linkedin) setLinkedin(parsed.linkedin)
    } catch {
      // ignore malformed stored data
    }
  }, [])

  useEffect(() => {
    const payload = {
      name,
      email,
      phone,
      location,
      summary,
      education,
      experience,
      projects,
      skills,
      github,
      linkedin,
    }
    window.localStorage.setItem('resumeBuilderData', JSON.stringify(payload))
  }, [name, email, phone, location, summary, education, experience, projects, skills, github, linkedin])

  const handleLoadSample = () => {
    setName('Jordan Taylor')
    setEmail('jordan.taylor@example.com')
    setPhone('+1 (555) 123-4567')
    setLocation('San Francisco, CA')
    setSummary(
      'Product-focused software engineer with 5+ years building reliable web experiences. I care about clean interfaces, clear communication, and fast feedback loops.'
    )
    setEducation([
      {
        id: 'edu-1',
        school: 'State University',
        degree: 'B.S. Computer Science',
        period: '2014 – 2018',
      },
    ])
    setExperience([
      {
        id: 'exp-1',
        company: 'Acme Corp',
        role: 'Senior Software Engineer',
        period: '2021 – Present',
      },
      {
        id: 'exp-2',
        company: 'Bright Labs',
        role: 'Software Engineer',
        period: '2018 – 2021',
      },
    ])
    setProjects([
      {
        id: 'proj-1',
        name: 'Portfolio Platform',
        description: 'Minimalistic portfolio generator used by 200+ designers.',
      },
    ])
    setSkills('TypeScript, React, Node.js, REST APIs, Testing, Communication')
    setGithub('https://github.com/jordantaylor')
    setLinkedin('https://linkedin.com/in/jordantaylor')
  }

  const skillList = useMemo(
    () =>
      skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    [skills]
  )

  const atsInfo = useMemo(() => {
    let score = 0

    const summaryWordCount = summary
      .trim()
      .split(/\s+/)
      .filter(Boolean).length
    const hasGoodSummary = summaryWordCount >= 40 && summaryWordCount <= 120

    const filledProjects = projects.filter(
      (p) => p.name.trim().length > 0 || p.description.trim().length > 0
    )
    const hasEnoughProjects = filledProjects.length >= 2

    const filledExperience = experience.filter(
      (e) => e.company.trim().length > 0 || e.role.trim().length > 0 || e.period.trim().length > 0
    )
    const hasExperience = filledExperience.length >= 1

    const skillsCount = skillList.length
    const hasEnoughSkills = skillsCount >= 8

    const hasLinks = github.trim().length > 0 || linkedin.trim().length > 0

    const measurableText = [
      ...filledProjects.map((p) => p.description),
      ...filledExperience.map((e) => `${e.role} ${e.company}`),
    ].join(' ')
    const hasNumbers = /(\d|%|k\b|K\b|\bX\b)/.test(measurableText)

    const hasCompleteEducation = education.some(
      (e) => e.school.trim().length > 0 && e.degree.trim().length > 0 && e.period.trim().length > 0
    )

    if (hasGoodSummary) score += 15
    if (hasEnoughProjects) score += 10
    if (hasExperience) score += 10
    if (hasEnoughSkills) score += 10
    if (hasLinks) score += 10
    if (hasNumbers) score += 15
    if (hasCompleteEducation) score += 10

    if (score > 100) score = 100

    const suggestions: string[] = []
    if (!hasGoodSummary) {
      suggestions.push('Write a stronger summary (40–120 words).')
    }
    if (!hasEnoughProjects) {
      suggestions.push('Add at least 2 projects.')
    }
    if (!hasExperience) {
      suggestions.push('Add at least 1 experience entry.')
    }
    if (!hasEnoughSkills) {
      suggestions.push('Add more skills (target 8+).')
    }
    if (!hasLinks) {
      suggestions.push('Add a GitHub or LinkedIn link.')
    }
    if (!hasNumbers) {
      suggestions.push('Add measurable impact (numbers) in your bullets.')
    }
    if (!hasCompleteEducation) {
      suggestions.push('Complete your education details (school, degree, period).')
    }

    return { score, suggestions: suggestions.slice(0, 3) }
  }, [summary, projects, experience, skillList, github, linkedin, education])

  const scorePercent = atsInfo.score

  return (
    <main className="kn-main">
      <section className="kn-builder-layout">
        <div className="kn-builder-left">
          <div className="kn-builder-header">
            <h2>Builder</h2>
            <button className="kn-ghost-button" onClick={handleLoadSample} type="button">
              Load Sample Data
            </button>
          </div>

          <div className="kn-section">
            <h3>Personal Info</h3>
            <div className="kn-field-grid">
              <label>
                <span>Name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} />
              </label>
              <label>
                <span>Email</span>
                <input value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>
              <label>
                <span>Phone</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} />
              </label>
              <label>
                <span>Location</span>
                <input value={location} onChange={(e) => setLocation(e.target.value)} />
              </label>
            </div>
          </div>

          <div className="kn-section">
            <h3>Summary</h3>
            <textarea
              className="kn-textarea"
              rows={4}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          <div className="kn-section">
            <h3>Education</h3>
            <button
              className="kn-outline-button"
              type="button"
              onClick={() =>
                setEducation((prev) => [
                  ...prev,
                  { id: `edu-${prev.length + 1}`, school: '', degree: '', period: '' },
                ])
              }
            >
              Add Education
            </button>
            <div className="kn-stack">
              {education.map((entry, index) => (
                <div key={entry.id} className="kn-card-row">
                  <input
                    placeholder="School"
                    value={entry.school}
                    onChange={(e) => {
                      const next = [...education]
                      next[index] = { ...entry, school: e.target.value }
                      setEducation(next)
                    }}
                  />
                  <input
                    placeholder="Degree"
                    value={entry.degree}
                    onChange={(e) => {
                      const next = [...education]
                      next[index] = { ...entry, degree: e.target.value }
                      setEducation(next)
                    }}
                  />
                  <input
                    placeholder="Period"
                    value={entry.period}
                    onChange={(e) => {
                      const next = [...education]
                      next[index] = { ...entry, period: e.target.value }
                      setEducation(next)
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="kn-section">
            <h3>Experience</h3>
            <button
              className="kn-outline-button"
              type="button"
              onClick={() =>
                setExperience((prev) => [
                  ...prev,
                  { id: `exp-${prev.length + 1}`, company: '', role: '', period: '' },
                ])
              }
            >
              Add Experience
            </button>
            <div className="kn-stack">
              {experience.map((entry, index) => (
                <div key={entry.id} className="kn-card-row">
                  <input
                    placeholder="Company"
                    value={entry.company}
                    onChange={(e) => {
                      const next = [...experience]
                      next[index] = { ...entry, company: e.target.value }
                      setExperience(next)
                    }}
                  />
                  <input
                    placeholder="Role"
                    value={entry.role}
                    onChange={(e) => {
                      const next = [...experience]
                      next[index] = { ...entry, role: e.target.value }
                      setExperience(next)
                    }}
                  />
                  <input
                    placeholder="Period"
                    value={entry.period}
                    onChange={(e) => {
                      const next = [...experience]
                      next[index] = { ...entry, period: e.target.value }
                      setExperience(next)
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="kn-section">
            <h3>Projects</h3>
            <button
              className="kn-outline-button"
              type="button"
              onClick={() =>
                setProjects((prev) => [
                  ...prev,
                  { id: `proj-${prev.length + 1}`, name: '', description: '' },
                ])
              }
            >
              Add Project
            </button>
            <div className="kn-stack">
              {projects.map((entry, index) => (
                <div key={entry.id} className="kn-card-column">
                  <input
                    placeholder="Project name"
                    value={entry.name}
                    onChange={(e) => {
                      const next = [...projects]
                      next[index] = { ...entry, name: e.target.value }
                      setProjects(next)
                    }}
                  />
                  <textarea
                    className="kn-textarea"
                    rows={2}
                    placeholder="Short description"
                    value={entry.description}
                    onChange={(e) => {
                      const next = [...projects]
                      next[index] = { ...entry, description: e.target.value }
                      setProjects(next)
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="kn-section">
            <h3>Skills</h3>
            <label>
              <span>Comma-separated</span>
              <input
                placeholder="TypeScript, React, Communication"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
              />
            </label>
          </div>

          <div className="kn-section">
            <h3>Links</h3>
            <div className="kn-field-grid">
              <label>
                <span>GitHub</span>
                <input value={github} onChange={(e) => setGithub(e.target.value)} />
              </label>
              <label>
                <span>LinkedIn</span>
                <input value={linkedin} onChange={(e) => setLinkedin(e.target.value)} />
              </label>
            </div>
          </div>
        </div>

        <aside className="kn-builder-right">
          <div className="kn-preview-shell">
            <div className="kn-ats-panel">
              <div className="kn-ats-header">
                <span className="kn-ats-label">ATS Readiness Score</span>
                <span className="kn-ats-score">{atsInfo.score}</span>
              </div>
              <div className="kn-ats-meter">
                <div className="kn-ats-meter-fill" style={{ width: `${scorePercent}%` }} />
              </div>
              {atsInfo.suggestions.length > 0 && (
                <div className="kn-ats-suggestions">
                  {atsInfo.suggestions.map((suggestion) => (
                    <div key={suggestion} className="kn-ats-suggestion-item">
                      {suggestion}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <h2>Live Preview</h2>
            <p className="kn-preview-caption">
              Real-time view of what a recruiter will skim first.
            </p>
            <div className="kn-resume-preview">
              <header className="kn-resume-header">
                <div className="kn-resume-name">{name || 'Your Name'}</div>
                <div className="kn-resume-meta">
                  {[email, phone, location].filter(Boolean).join(' · ')}
                </div>
              </header>

              {summary.trim().length > 0 && (
                <section className="kn-resume-section">
                  <div className="kn-resume-section-title">Summary</div>
                  <p className="kn-resume-body">{summary}</p>
                </section>
              )}

              {experience.some(
                (e) =>
                  e.company.trim().length > 0 ||
                  e.role.trim().length > 0 ||
                  e.period.trim().length > 0
              ) ||
              education.some(
                (e) =>
                  e.school.trim().length > 0 ||
                  e.degree.trim().length > 0 ||
                  e.period.trim().length > 0
              ) ? (
                <section className="kn-resume-two-column">
                  <div>
                    {experience.some(
                      (e) =>
                        e.company.trim().length > 0 ||
                        e.role.trim().length > 0 ||
                        e.period.trim().length > 0
                    ) && (
                      <>
                        <div className="kn-resume-section-title">Experience</div>
                        <div className="kn-resume-stack">
                          {experience
                            .filter(
                              (e) =>
                                e.company.trim().length > 0 ||
                                e.role.trim().length > 0 ||
                                e.period.trim().length > 0
                            )
                            .map((exp) => (
                              <div key={exp.id} className="kn-resume-item">
                                <div className="kn-resume-item-main">
                                  <span className="kn-resume-item-title">
                                    {exp.role || 'Role'}
                                  </span>
                                  <span className="kn-resume-item-meta">
                                    {exp.company || 'Company'}
                                    {exp.period ? ` · ${exp.period}` : ''}
                                  </span>
                                </div>
                              </div>
                            ))}
                        </div>
                      </>
                    )}
                  </div>
                  <div>
                    {education.some(
                      (e) =>
                        e.school.trim().length > 0 ||
                        e.degree.trim().length > 0 ||
                        e.period.trim().length > 0
                    ) && (
                      <>
                        <div className="kn-resume-section-title">Education</div>
                        <div className="kn-resume-stack">
                          {education
                            .filter(
                              (e) =>
                                e.school.trim().length > 0 ||
                                e.degree.trim().length > 0 ||
                                e.period.trim().length > 0
                            )
                            .map((edu) => (
                              <div key={edu.id} className="kn-resume-item">
                                <div className="kn-resume-item-main">
                                  <span className="kn-resume-item-title">
                                    {edu.degree || 'Degree'}
                                  </span>
                                  <span className="kn-resume-item-meta">
                                    {edu.school || 'School'}
                                    {edu.period ? ` · ${edu.period}` : ''}
                                  </span>
                                </div>
                              </div>
                            ))}
                        </div>
                      </>
                    )}
                  </div>
                </section>
              ) : null}

              {projects.some(
                (p) => p.name.trim().length > 0 || p.description.trim().length > 0
              ) && (
                <section className="kn-resume-section">
                  <div className="kn-resume-section-title">Projects</div>
                  <div className="kn-resume-stack">
                    {projects
                      .filter(
                        (p) => p.name.trim().length > 0 || p.description.trim().length > 0
                      )
                      .map((proj) => (
                        <div key={proj.id} className="kn-resume-item">
                          <div className="kn-resume-item-main">
                            <span className="kn-resume-item-title">
                              {proj.name || 'Project name'}
                            </span>
                          </div>
                          {proj.description && (
                            <p className="kn-resume-body">{proj.description}</p>
                          )}
                        </div>
                      ))}
                  </div>
                </section>
              )}

              {skillList.length > 0 && (
                <section className="kn-resume-section">
                  <div className="kn-resume-section-title">Skills</div>
                  <div className="kn-resume-tag-row">
                    {skillList.map((skill) => (
                      <span key={skill} className="kn-resume-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {(github.trim().length > 0 || linkedin.trim().length > 0) && (
                <section className="kn-resume-section">
                  <div className="kn-resume-section-title">Links</div>
                  <div className="kn-resume-tag-column">
                    {github.trim().length > 0 && (
                      <span className="kn-resume-link-label">
                        GitHub<span className="kn-resume-link-url"> · {github}</span>
                      </span>
                    )}
                    {linkedin.trim().length > 0 && (
                      <span className="kn-resume-link-label">
                        LinkedIn<span className="kn-resume-link-url"> · {linkedin}</span>
                      </span>
                    )}
                  </div>
                </section>
              )}
            </div>
          </div>
        </aside>
      </section>
    </main>
  )
}

function PreviewPage() {
  return (
    <main className="kn-main-preview">
      <section className="kn-preview-container">
        <div className="kn-preview-header">
          <h2>Preview</h2>
          <p className="kn-preview-caption">
            Clean, black and white resume canvas — scoring and export will come later.
          </p>
        </div>
        <div className="kn-preview-page">
          <div className="kn-preview-block kn-preview-block-header" />
          <div className="kn-preview-grid">
            <div className="kn-preview-block kn-preview-block-body" />
            <div className="kn-preview-block kn-preview-block-sidebar" />
          </div>
          <div className="kn-preview-block kn-preview-block-footer" />
        </div>
      </section>
    </main>
  )
}

function ProofPage() {
  return (
    <main className="kn-main-centered">
      <section className="kn-panel">
        <h2>Proof</h2>
        <p className="kn-subtitle">
          This area will hold artifacts and links that demonstrate your build once the track is
          wired up.
        </p>
        <div className="kn-placeholder-box">
          <p>Proof artifact placeholders</p>
        </div>
      </section>
    </main>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <TopNav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/builder" element={<BuilderPage />} />
        <Route path="/preview" element={<PreviewPage />} />
        <Route path="/proof" element={<ProofPage />} />
      </Routes>
    </BrowserRouter>
  )
}

