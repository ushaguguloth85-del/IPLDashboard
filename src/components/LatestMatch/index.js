// Write your code here
import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props

  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
  } = latestMatchDetails

  return (
    <>
      <h1 className="latest-match-heading">Latest Matches</h1>

      <div className="latest-match-card">
        <div>
          <p className="team-name">{competingTeam}</p>
          <p className="match-details">{date}</p>
          <p className="match-details">{venue}</p>
          <p className="match-details">{result}</p>
        </div>

        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="latest-match-logo"
        />

        <div className="match-info">
          <p className="match-label">First Innings</p>
          <p className="match-details">{firstInnings}</p>

          <p className="match-label">Second Innings</p>
          <p className="match-details">{secondInnings}</p>

          <p className="match-label">Man Of The Match</p>
          <p className="match-details">{manOfTheMatch}</p>

          <p className="match-label">Umpires</p>
          <p className="match-details">{umpires}</p>
        </div>
      </div>
    </>
  )
}

export default LatestMatch
