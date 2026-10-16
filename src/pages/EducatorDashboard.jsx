import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  FileSearch,
  Filter,
  LayoutDashboard,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react'
import {
  assignments as seededAssignments,
  competencies,
  knowledgeGaps,
  knowledgeSources,
  readinessTrend,
  recentActivity,
  representatives,
  researchFindings,
} from '../data/educatorData'
import {
  evidenceLabel,
  filterRepresentatives,
  readinessStatus,
  readinessSummary,
} from '../lib/readiness'
import '../styles/EducatorDashboard.css'
import DemoResetControl from '../components/DemoResetControl'
import { useCompetency } from '../context/CompetencyContext'

const sections = [
  ['Overview', LayoutDashboard],
  ['Readiness', Activity],
  ['Knowledge Gaps', AlertTriangle],
  ['Teams & Representatives', Users],
  ['Education Assignments', ClipboardList],
  ['Knowledge Base', BookOpen],
  ['Research Review', FileSearch],
  ['Reports', TrendingUp],
]

const statusClass = (value) =>
  value.toLowerCase().replaceAll(' ', '-').replaceAll('·', '')

function Status({ children }) {
  return (
    <span className={`edStatus ${statusClass(String(children))}`}>
      {children}
    </span>
  )
}

function EmptyState({ title = 'No results match these filters.' }) {
  return (
    <div className="edEmpty">
      <Search size={24} />
      <strong>{title}</strong>
      <span>Adjust the active filters to broaden this view.</span>
    </div>
  )
}

export default function EducatorDashboard() {
  const { demoResetVersion } = useCompetency()
  const [section, setSection] = useState('Overview')
  const [filters, setFilters] = useState({
    product: 'All',
    team: 'All',
    region: 'All',
    role: 'All',
    manager: 'All',
  })
  const [selectedGap, setSelectedGap] = useState(null)
  const [selectedRep, setSelectedRep] = useState(null)
  const [assignmentRows, setAssignmentRows] = useState(seededAssignments)
  const [notice, setNotice] = useState('')
  const filtered = useMemo(
    () => filterRepresentatives(representatives, filters),
    [filters],
  )
  const summary = readinessSummary(filtered)
  const updateFilter = (key, value) =>
    setFilters((current) => ({ ...current, [key]: value }))

  useEffect(() => {
    setSection('Overview')
    setFilters({
      product: 'All',
      team: 'All',
      region: 'All',
      role: 'All',
      manager: 'All',
    })
    setSelectedGap(null)
    setSelectedRep(null)
    setAssignmentRows(seededAssignments)
    setNotice('')
  }, [demoResetVersion])

  function createAssignment(gap) {
    if (!gap) return
    setAssignmentRows((rows) => [
      {
        id: `draft-${Date.now()}`,
        title: gap.action,
        audience: gap.teams.join(', '),
        due: 'Not set',
        status: 'Draft',
        completion: 0,
        target: 85,
        requiresReassessment: true,
      },
      ...rows,
    ])
    setNotice(`Draft assignment created for “${gap.topic}”.`)
    setSection('Education Assignments')
    setSelectedGap(null)
  }

  return (
    <div className="educatorShell">
      <aside className="educatorSidebar">
        <Link className="edBack" to="/dashboard">
          <ArrowLeft size={16} /> Representative view
        </Link>
        <div className="edBrand">
          <div>S</div>
          <span>
            Synetra<strong>Medical Education</strong>
          </span>
        </div>
        <nav aria-label="Medical Education navigation">
          {sections.map(([label, Icon]) => (
            <button
              key={label}
              className={section === label ? 'active' : ''}
              onClick={() => setSection(label)}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>
        <div className="edUser">
          <div>DK</div>
          <span>
            <strong>Dana Kim</strong>
            <small>Medical Education Director</small>
          </span>
        </div>
        <DemoResetControl />
      </aside>

      <main className="educatorMain">
        <header className="edHeader">
          <div>
            <span className="edEyebrow">ORGANIZATION READINESS</span>
            <h1>{section}</h1>
            <p>
              Fictional development data · No PHI · Updated September 21, 2026
              at 9:45 AM ET
            </p>
          </div>
          <div className="edHeaderActions">
            <button className="edDate">Last 30 days ▾</button>
            <button
              className="edPrimary"
              onClick={() => setSection('Education Assignments')}
            >
              Create assignment
            </button>
          </div>
        </header>

        {notice && (
          <div className="edNotice" role="status">
            <CheckCircle2 size={17} />
            {notice}
            <button
              aria-label="Dismiss notification"
              onClick={() => setNotice('')}
            >
              ×
            </button>
          </div>
        )}

        {[
          'Overview',
          'Readiness',
          'Knowledge Gaps',
          'Teams & Representatives',
        ].includes(section) && (
          <section className="edFilters" aria-label="Dashboard filters">
            <div className="edFilterTitle">
              <Filter size={16} />
              <strong>Filters</strong>
              <span>{filtered.length} representatives in view</span>
            </div>
            {Object.entries({
              product: 'Product',
              team: 'Team',
              region: 'Region',
              role: 'Representative role',
              manager: 'Manager',
            }).map(([key, label]) => (
              <label key={key}>
                {label}
                <select
                  value={filters[key]}
                  onChange={(event) => updateFilter(key, event.target.value)}
                >
                  <option>All</option>
                  {[...new Set(representatives.map((row) => row[key]))].map(
                    (value) => (
                      <option key={value}>{value}</option>
                    ),
                  )}
                </select>
              </label>
            ))}
            <button
              className="edReset"
              onClick={() =>
                setFilters({
                  product: 'All',
                  team: 'All',
                  region: 'All',
                  role: 'All',
                  manager: 'All',
                })
              }
            >
              Reset
            </button>
          </section>
        )}

        {section === 'Overview' && (
          <Overview
            rows={filtered}
            summary={summary}
            onSection={setSection}
            onGap={setSelectedGap}
          />
        )}
        {section === 'Readiness' && (
          <Readiness rows={filtered} onRep={setSelectedRep} />
        )}
        {section === 'Knowledge Gaps' && (
          <Gaps rows={knowledgeGaps} onGap={setSelectedGap} />
        )}
        {section === 'Teams & Representatives' && (
          <Teams rows={filtered} onRep={setSelectedRep} />
        )}
        {section === 'Education Assignments' && (
          <Assignments rows={assignmentRows} setRows={setAssignmentRows} />
        )}
        {section === 'Knowledge Base' && <KnowledgeBase />}
        {section === 'Research Review' && <ResearchReview />}
        {section === 'Reports' && <Reports />}
      </main>

      {selectedGap && (
        <GapPanel
          gap={selectedGap}
          onClose={() => setSelectedGap(null)}
          onAssign={createAssignment}
        />
      )}
      {selectedRep && (
        <RepresentativePanel
          rep={selectedRep}
          onClose={() => setSelectedRep(null)}
        />
      )}
    </div>
  )
}

function Overview({ rows, summary, onSection, onGap }) {
  if (!rows.length) return <EmptyState />
  const distribution = [
    'Strong',
    'On Track',
    'Suggested Review',
    'Priority Review',
    'Not assessed',
  ].map((status) => [
    status,
    rows.filter((row) => readinessStatus(row.score) === status).length,
  ])
  const teamScores = [...new Set(rows.map((row) => row.team))].map((team) => [
    team,
    readinessSummary(rows.filter((row) => row.team === team)).average,
  ])
  return (
    <>
      <section className="edMetrics">
        <Metric
          label="Overall readiness"
          value={`${summary.average ?? '—'}%`}
          detail="↑ 4 points vs prior period"
          primary
        />
        <Metric
          label="Representatives assessed"
          value={summary.assessed}
          detail={`${summary.notAssessed} not yet assessed`}
        />
        <Metric
          label="Strong"
          value={summary.ready}
          detail={`${summary.attention} require attention`}
        />
        <Metric
          label="Active assignments"
          value={3}
          detail="68% completion rate"
        />
        <Metric
          label="Critical gaps"
          value={1}
          detail="5 gaps monitored"
          warning
        />
        <Metric
          label="Awaiting review"
          value={3}
          detail="2 content · 1 research"
        />
      </section>
      <section className="edOverviewGrid">
        <article className="edCard edTrend">
          <CardHead
            title="Readiness trend"
            subtitle="Average assessed readiness over eight periods"
          />
          <div className="trendChart">
            {readinessTrend.map((value, index) => (
              <div key={index}>
                <span style={{ height: `${value}%` }} />
                <small>{value}</small>
              </div>
            ))}
          </div>
          <p className="edInsight">
            Readiness improved 9 points; evidence volume increased 18%.
          </p>
        </article>
        <article className="edCard">
          <CardHead
            title="Readiness distribution"
            subtitle="Status and representative count"
            action={() => onSection('Readiness')}
          />
          <div className="distribution">
            {distribution.map(([status, count]) => (
              <div key={status}>
                <Status>{status}</Status>
                <span className="distTrack">
                  <i
                    style={{
                      width: `${Math.max(4, (count / rows.length) * 100)}%`,
                    }}
                  />
                </span>
                <strong>{count}</strong>
              </div>
            ))}
          </div>
        </article>
        <article className="edCard">
          <CardHead
            title="Readiness by team"
            subtitle="Average score; sparse evidence is labeled"
          />
          <div className="teamBars">
            {teamScores.map(([team, score]) => (
              <div key={team}>
                <span>{team}</span>
                <div>
                  <i style={{ width: `${score ?? 0}%` }} />
                </div>
                <strong>{score ?? '—'}%</strong>
              </div>
            ))}
          </div>
        </article>
        <article className="edCard edGaps">
          <CardHead
            title="Top knowledge gaps"
            subtitle="Ranked by severity and prevalence"
            action={() => onSection('Knowledge Gaps')}
          />
          {knowledgeGaps.slice(0, 4).map((gap) => (
            <button key={gap.id} onClick={() => onGap(gap)}>
              <Status>{gap.severity}</Status>
              <span>
                <strong>{gap.topic}</strong>
                <small>
                  {gap.prevalence}% affected · {gap.competency}
                </small>
              </span>
              <b>›</b>
            </button>
          ))}
        </article>
        <article className="edCard">
          <CardHead
            title="Competency performance"
            subtitle="Organization average across assessed representatives"
          />
          <div className="competencyList">
            {competencies.slice(0, 6).map((item) => {
              const avg = Math.round(
                rows
                  .filter((r) => r.score !== null)
                  .reduce((sum, r) => sum + (r.competencies[item] || 0), 0) /
                  Math.max(1, summary.assessed),
              )
              return (
                <div key={item}>
                  <span>{item}</span>
                  <div>
                    <i style={{ width: `${avg}%` }} />
                  </div>
                  <strong>{avg}%</strong>
                </div>
              )
            })}
          </div>
        </article>
        <article className="edCard">
          <CardHead
            title="Recent assessment activity"
            subtitle="Summaries only; private transcripts are restricted"
          />
          <div className="activityList">
            {recentActivity.map(([name, scenario, status, date]) => (
              <div key={`${name}-${date}`}>
                <span>
                  <strong>{name}</strong>
                  <small>
                    {scenario} · {date}
                  </small>
                </span>
                <Status>{status}</Status>
              </div>
            ))}
          </div>
        </article>
      </section>
    </>
  )
}

const Metric = ({ label, value, detail, primary, warning }) => (
  <article
    className={`edMetric ${primary ? 'primary' : ''} ${warning ? 'warning' : ''}`}
  >
    <span>{label}</span>
    <strong>{value}</strong>
    <small>{detail}</small>
  </article>
)
const CardHead = ({ title, subtitle, action }) => (
  <header className="edCardHead">
    <div>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
    {action && <button onClick={action}>View all</button>}
  </header>
)

function Readiness({ rows, onRep }) {
  return (
    <section className="edCard edTableCard">
      <CardHead
        title="Representative readiness"
        subtitle="Transparent status, evidence sufficiency, trend, and last assessment"
      />
      {rows.length ? (
        <div className="edTableWrap">
          <table>
            <thead>
              <tr>
                <th>Representative</th>
                <th>Status</th>
                <th>Score</th>
                <th>Evidence</th>
                <th>Trend</th>
                <th>Last assessed</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((rep) => (
                <tr key={rep.id}>
                  <td>
                    <strong>{rep.name}</strong>
                    <small>
                      {rep.team} · {rep.product}
                    </small>
                  </td>
                  <td>
                    <Status>{readinessStatus(rep.score)}</Status>
                  </td>
                  <td>{rep.score === null ? '—' : `${rep.score}%`}</td>
                  <td>
                    {evidenceLabel(rep.assessments)}
                    <small>{rep.assessments} assessments</small>
                  </td>
                  <td className={rep.trend < 0 ? 'down' : 'up'}>
                    {rep.trend
                      ? `${rep.trend > 0 ? '↑' : '↓'} ${Math.abs(rep.trend)}`
                      : '—'}
                  </td>
                  <td>{rep.lastAssessed ?? 'Not assessed'}</td>
                  <td>
                    <button onClick={() => onRep(rep)}>Review</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState />
      )}
    </section>
  )
}

function Gaps({ rows, onGap }) {
  const [type, setType] = useState('All')
  const visible = rows.filter((gap) => type === 'All' || gap.type === type)
  return (
    <section className="edCard edTableCard">
      <CardHead
        title="Actionable knowledge gaps"
        subtitle="Fictional findings ranked by severity and prevalence"
      />
      <div className="edSubFilters">
        <label>
          Gap type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>All</option>
            {[...new Set(rows.map((g) => g.type))].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="gapList">
        {visible.map((gap) => (
          <button key={gap.id} onClick={() => onGap(gap)}>
            <div>
              <Status>{gap.severity}</Status>
              <span className="gapType">{gap.type}</span>
            </div>
            <span>
              <strong>{gap.topic}</strong>
              <small>{gap.description}</small>
              <em>
                {gap.affected} representatives · {gap.prevalence}% assessed ·{' '}
                {gap.product}
              </em>
            </span>
            <span className="gapOwner">
              {gap.owner}
              <small>{gap.status}</small>
            </span>
            <b>›</b>
          </button>
        ))}
      </div>
    </section>
  )
}

function Teams({ rows, onRep }) {
  const teams = [...new Set(rows.map((r) => r.team))]
  return (
    <div className="teamGrid">
      {teams.map((team) => {
        const members = rows.filter((r) => r.team === team)
        const sum = readinessSummary(members)
        return (
          <article className="edCard" key={team}>
            <CardHead
              title={team}
              subtitle={`${members.length} representatives · ${sum.assessed} assessed`}
            />
            <div className="teamScore">
              <strong>{sum.average ?? '—'}%</strong>
              <span>Team readiness</span>
            </div>
            {members.map((rep) => (
              <button
                className="teamMember"
                key={rep.id}
                onClick={() => onRep(rep)}
              >
                <span>
                  <strong>{rep.name}</strong>
                  <small>{evidenceLabel(rep.assessments)}</small>
                </span>
                <Status>{readinessStatus(rep.score)}</Status>
              </button>
            ))}
          </article>
        )
      })}
    </div>
  )
}

function Assignments({ rows, setRows }) {
  const advance = (id) =>
    setRows((all) =>
      all.map((row) =>
        row.id === id
          ? {
              ...row,
              status:
                row.status === 'Draft'
                  ? 'Scheduled'
                  : row.status === 'Scheduled'
                    ? 'Active'
                    : row.status,
            }
          : row,
      ),
    )
  return (
    <section className="edCard edTableCard">
      <CardHead
        title="Education assignments"
        subtitle="Draft, schedule, monitor, and require reassessment"
      />
      <div className="assignmentGrid">
        {rows.map((row) => (
          <article key={row.id}>
            <div>
              <Status>{row.status}</Status>
              <span>
                {row.requiresReassessment
                  ? 'Reassessment required'
                  : 'No reassessment'}
              </span>
            </div>
            <h3>{row.title}</h3>
            <p>{row.audience}</p>
            <dl>
              <div>
                <dt>Due</dt>
                <dd>{row.due}</dd>
              </div>
              <div>
                <dt>Completion</dt>
                <dd>{row.completion}%</dd>
              </div>
              <div>
                <dt>Target</dt>
                <dd>{row.target}%</dd>
              </div>
            </dl>
            {['Draft', 'Scheduled'].includes(row.status) && (
              <button onClick={() => advance(row.id)}>
                {row.status === 'Draft'
                  ? 'Schedule assignment'
                  : 'Activate assignment'}
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

function KnowledgeBase() {
  return (
    <section className="edCard edTableCard">
      <CardHead
        title="Knowledge base"
        subtitle="Only approved, current sources are authoritative for coach expectations"
      />
      <div className="knowledgeLegend">
        <Status>Approved</Status>
        <span>Authoritative</span>
        <Status>In review</Status>
        <span>Not authoritative</span>
        <Status>Superseded</Status>
        <span>Excluded</span>
      </div>
      <div className="edTableWrap">
        <table>
          <thead>
            <tr>
              <th>Document</th>
              <th>Product</th>
              <th>Version</th>
              <th>Status</th>
              <th>Effective</th>
              <th>Processing</th>
              <th>Usage</th>
            </tr>
          </thead>
          <tbody>
            {knowledgeSources.map((source) => (
              <tr key={source.id}>
                <td>
                  <strong>{source.title}</strong>
                  <small>
                    {source.type} · Owner: {source.owner}
                  </small>
                </td>
                <td>{source.product}</td>
                <td>{source.version}</td>
                <td>
                  <Status>{source.status}</Status>
                </td>
                <td>{source.effective}</td>
                <td>{source.processing}</td>
                <td>
                  {source.citations} citations · {source.gaps} gaps
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function ResearchReview() {
  return (
    <section className="edCard">
      <CardHead
        title="External research review"
        subtitle="Unapproved findings never influence readiness scoring or approved-answer expectations"
      />
      <div className="researchWarning">
        <ShieldCheck size={20} />
        <span>
          <strong>Separated from approved internal knowledge</strong>Research
          must complete educator and medical/compliance review before
          publication.
        </span>
      </div>
      <div className="researchGrid">
        {researchFindings.map((item) => (
          <article key={item.id}>
            <Status>{item.status}</Status>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <dl>
              <div>
                <dt>Publisher</dt>
                <dd>{item.publisher}</dd>
              </div>
              <div>
                <dt>Product</dt>
                <dd>{item.product}</dd>
              </div>
              <div>
                <dt>Reviewer</dt>
                <dd>{item.reviewer}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  )
}

const Reports = () => (
  <section className="edCard">
    <CardHead title="Reports" subtitle="Lightweight Phase 1 view" />
    <div className="edEmpty">
      <TrendingUp size={24} />
      <strong>Export-ready reporting is planned with persistent data.</strong>
      <span>
        Current development data can be reviewed in Overview and Readiness.
      </span>
    </div>
  </section>
)

function GapPanel({ gap, onClose, onAssign }) {
  return (
    <div
      className="edOverlay"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <aside
        className="edPanel"
        role="dialog"
        aria-modal="true"
        aria-label={`${gap.topic} gap details`}
      >
        <button
          className="edPanelClose"
          onClick={onClose}
          aria-label="Close gap details"
        >
          ×
        </button>
        <span className="edEyebrow">KNOWLEDGE GAP DETAIL</span>
        <h2>{gap.topic}</h2>
        <div className="panelStatuses">
          <Status>{gap.severity}</Status>
          <Status>{gap.type}</Status>
          <Status>{gap.status}</Status>
        </div>
        <p className="panelLead">{gap.description}</p>
        <dl className="panelFacts">
          <div>
            <dt>Prevalence</dt>
            <dd>
              {gap.affected} representatives · {gap.prevalence}% assessed
            </dd>
          </div>
          <div>
            <dt>Competency</dt>
            <dd>{gap.competency}</dd>
          </div>
          <div>
            <dt>Affected teams</dt>
            <dd>{gap.teams.join(', ')}</dd>
          </div>
          <div>
            <dt>Owner</dt>
            <dd>{gap.owner}</dd>
          </div>
          <div>
            <dt>Trend</dt>
            <dd>
              {gap.trend > 0 ? 'Improving' : 'Declining'} {Math.abs(gap.trend)}{' '}
              points
            </dd>
          </div>
        </dl>
        <section className="evidenceBox">
          <h3>Why this finding exists</h3>
          <p>
            <strong>Assessment evidence:</strong> {gap.evidence}
          </p>
          <p>
            <strong>Approved source:</strong> {gap.source}
          </p>
          <small>
            Fictional development record. Full private coaching transcript is
            not available in this view.
          </small>
        </section>
        <section className="interventionBox">
          <h3>Recommended action</h3>
          <p>{gap.action}</p>
          <button className="edPrimary" onClick={() => onAssign(gap)}>
            Create draft assignment
          </button>
        </section>
      </aside>
    </div>
  )
}

function RepresentativePanel({ rep, onClose }) {
  return (
    <div
      className="edOverlay"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <aside
        className="edPanel repPanel"
        role="dialog"
        aria-modal="true"
        aria-label={`${rep.name} readiness details`}
      >
        <button
          className="edPanelClose"
          onClick={onClose}
          aria-label="Close representative details"
        >
          ×
        </button>
        <span className="edEyebrow">REPRESENTATIVE READINESS</span>
        <h2>{rep.name}</h2>
        <p>
          {rep.team} · {rep.role} · Manager: {rep.manager}
        </p>
        <div className="repHeadline">
          <div>
            <strong>
              {rep.score ?? '—'}
              {rep.score !== null && '%'}
            </strong>
            <Status>{readinessStatus(rep.score)}</Status>
          </div>
          <div>
            <span>{rep.assessments} assessments</span>
            <small>
              {evidenceLabel(rep.assessments)} · Last:{' '}
              {rep.lastAssessed ?? 'Never'}
            </small>
          </div>
        </div>
        {rep.assessments < 3 && (
          <div className="sparseNote">
            This status is based on limited evidence and should not be treated
            as statistically conclusive.
          </div>
        )}
        <h3>Competency breakdown</h3>
        <div className="competencyList">
          {Object.entries(rep.competencies).map(([key, value]) => (
            <div key={key}>
              <span>{key}</span>
              <div>
                <i style={{ width: `${value}%` }} />
              </div>
              <strong>{rep.assessments ? `${value}%` : '—'}</strong>
            </div>
          ))}
        </div>
        <div className="repColumns">
          <section>
            <h3>Strengths</h3>
            {rep.strengths.length ? (
              rep.strengths.map((x) => <p key={x}>✓ {x}</p>)
            ) : (
              <p>No assessment evidence yet.</p>
            )}
          </section>
          <section>
            <h3>Priority development</h3>
            {rep.priorities.map((x) => (
              <p key={x}>→ {x}</p>
            ))}
          </section>
        </div>
        <section className="evidenceBox">
          <h3>Evidence-linked feedback</h3>
          <p>
            Short summarized evidence is shown only to explain a finding.
            Complete coaching transcripts are restricted and access would be
            audited.
          </p>
          <small>
            {rep.scenarios} scenarios completed · {rep.assignments} active
            assignments
          </small>
        </section>
      </aside>
    </div>
  )
}
