// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {PieChart, Pie, Cell, Legend, Tooltip} from 'recharts'

import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import './index.css'

const teamBackgroundColors = {
  RCB: 'rcb',
  KKR: 'kkr',
  KXP: 'kxp',
  CSK: 'csk',
  RR: 'rr',
  MI: 'mi',
  SH: 'sh',
  DC: 'dc',
}

const chartColors = ['#18ed66', '#e31a1a', '#f7db00']

class TeamMatches extends Component {
  state = {
    teamMatchesData: {},
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamMatchesData()
  }

  getFormattedData = data => ({
    umpires: data.umpires,
    result: data.result,
    manOfTheMatch: data.man_of_the_match,
    id: data.id,
    date: data.date,
    venue: data.venue,
    competingTeam: data.competing_team,
    competingTeamLogo: data.competing_team_logo,
    firstInnings: data.first_innings,
    secondInnings: data.second_innings,
    matchStatus: data.match_status,
  })

  getTeamMatchesData = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const updatedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: this.getFormattedData(data.latest_match_details),
      recentMatches: data.recent_matches.map(eachMatch =>
        this.getFormattedData(eachMatch),
      ),
    }

    this.setState({
      teamMatchesData: updatedData,
      isLoading: false,
    })
  }

  renderLoader = () => (
    <div testid="loader" data-testid="loader" className="loader-container">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  getMatchStatistics = recentMatches => {
    const matchesWon = recentMatches.filter(
      eachMatch => eachMatch.matchStatus.toLowerCase() === 'won',
    ).length

    const matchesLost = recentMatches.filter(
      eachMatch => eachMatch.matchStatus.toLowerCase() === 'lost',
    ).length

    const matchesDrawn = recentMatches.filter(eachMatch => {
      const status = eachMatch.matchStatus.toLowerCase()
      const result = eachMatch.result.toLowerCase()

      return (
        status === 'drawn' ||
        status === 'draw' ||
        status === 'tied' ||
        result.includes('draw') ||
        result.includes('tie')
      )
    }).length

    return [
      {name: 'Won', value: matchesWon},
      {name: 'Lost', value: matchesLost},
      {name: 'Drawn', value: matchesDrawn},
    ]
  }

  renderStatistics = recentMatches => {
    const statisticsData = this.getMatchStatistics(recentMatches)

    return (
      <div className="statistics-container">
        <h1 className="statistics-heading">Match Statistics</h1>

        <div className="statistics-chart">
          <PieChart width={320} height={300}>
            <Pie
              data={statisticsData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              nameKey="name"
              label
            >
              {statisticsData.map((entry, index) => (
                <Cell key={entry.name} fill={chartColors[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>

        <div className="statistics-details">
          {statisticsData.map((eachStat, index) => (
            <p key={eachStat.name} className="statistics-item">
              <span
                className="statistics-color"
                style={{backgroundColor: chartColors[index]}}
              />
              {eachStat.name}: {eachStat.value}
            </p>
          ))}
        </div>
      </div>
    )
  }

  renderTeamMatches = () => {
    const {teamMatchesData} = this.state

    const {teamBannerUrl, latestMatchDetails, recentMatches} = teamMatchesData

    return (
      <>
        <img src={teamBannerUrl} alt="team banner" className="team-banner" />

        <LatestMatch latestMatchDetails={latestMatchDetails} />

        {this.renderStatistics(recentMatches)}

        <h1 className="recent-matches-heading">Recent Matches</h1>

        <ul className="recent-matches-list">
          {recentMatches.map(eachMatch => (
            <MatchCard key={eachMatch.id} matchDetails={eachMatch} />
          ))}
        </ul>
      </>
    )
  }

  render() {
    const {isLoading} = this.state
    const {match, history} = this.props
    const {id} = match.params

    const bgClassName = teamBackgroundColors[id]

    return (
      <div className={`team-matches-container ${bgClassName}`}>
        <button
          type="button"
          className="back-button"
          onClick={() => history.push('/')}
        >
          Back
        </button>

        {isLoading ? this.renderLoader() : this.renderTeamMatches()}
      </div>
    )
  }
}

export default TeamMatches
