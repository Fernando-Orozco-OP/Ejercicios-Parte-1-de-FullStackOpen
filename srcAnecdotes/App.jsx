import { useState } from 'react'
const Header = () => {
  return (
    <h1>give feedback</h1>
  )
}

const Content = () => {
  return (
     <h1>statistics</h1>
  )
}

const Button = ({handleClick, text}) => {
  return (
    <button onClick={handleClick}>{text}</button>
  )
}

const StatisticLine = ({text, value}) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{value}</td>
    </tr>
  )
}

const Statisctics = ({good, neutral, bad}) => {
if (good === 0 && neutral === 0 && bad === 0) {
  return (
    <p>No feedback given</p>
  )
}
  const all = good + neutral + bad
  const average = (good - bad) / all
  const positive = good / all * 100

  return (
    <table>
    {/*}  <p>good {good}</p>
      <p>neutral {neutral}</p>
      <p>bad {bad}</p>
      <p>all {all}</p>
      <p>average {average}</p>
      <p>positive {positive} %</p>*/}
      <StatisticLine text="good" value={good} />
      <StatisticLine text="neutral" value={neutral} />
      <StatisticLine text="bad" value={bad} />
      <StatisticLine text="all" value={all} />
      <StatisticLine text="average" value={average} />
      <StatisticLine text="positive" value={positive + " %"} />
    </table>
  )
}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 10 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  // guarda los clics de cada botón en su propio estado
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const [selected, setSelected] = useState(0);

const goodClick = () => {
  setGood(good + 1);
}
const neutralClick = () => {
  setNeutral(neutral + 1);
}
const badClick = () => {
  setBad(bad + 1);
}

const randomString = () => {
  const randomIndex = Math.floor(Math.random() * anecdotes.length)
  setSelected(randomIndex);
}

const initialVotes = new Array(anecdotes.length).fill(0)
//console.log(initialVotes)
const [votes, setVotes] = useState(initialVotes)

const handleVote = () => {
  const newVotes = [...votes]
  newVotes[selected] += 1
  setVotes(newVotes)
}

const mostVotedIndex = votes.indexOf(Math.max(...votes))

  return (
    <div>
      <Header />
      <Button handleClick={goodClick} text="good" />
      <Button handleClick={neutralClick} text="neutral" />
      <Button handleClick={badClick} text="bad" />
     <Content />
     <Statisctics good={good} neutral={neutral} bad={bad} />
     <p>{anecdotes[selected]} </p>
     <h1>Anecdote of the day</h1>
     <p>{anecdotes[selected]}</p>
     <button onClick={() => setSelected(randomString())}>
      next anecdote
     </button>
     <button onClick ={handleVote}>
      vote
     </button>
     <p>has {votes[selected]} votes</p>
     <h1>Anecdote with most votes</h1>
     <p>{anecdotes[mostVotedIndex]}</p>
     <p>has {Math.max(...votes)} votes</p>
     {votes[mostVotedIndex] === 0 && <p>No votes yet</p>}: (<p>{anecdotes[mostVotedIndex]}</p>)
    </div>
  )
}

export default App