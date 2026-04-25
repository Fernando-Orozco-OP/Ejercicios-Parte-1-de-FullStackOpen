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
  // guarda los clics de cada botón en su propio estado
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

const goodClick = () => {
  setGood(good + 1)
}
const neutralClick = () => {
  setNeutral(neutral + 1)
}
const badClick = () => {
  setBad(bad + 1)
}

  return (
    <div>
      <Header />
      <Button handleClick={goodClick} text="good" />
      <Button handleClick={neutralClick} text="neutral" />
      <Button handleClick={badClick} text="bad" />
     <Content />
     <Statisctics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App