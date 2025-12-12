// Write your JS code here
import './index.css'

import CryptocurrencyItem from '../CryptocurrencyItem'

const CryptocurrenciesList = props => {
  const {cryptoData} = props

  return (
    <div className="con1">
      <h1 className="head12">Cryptocurrency Tracker</h1>
      <img
        className="cryptocurrency-img"
        src="https://assets.ccbp.in/frontend/react-js/cryptocurrency-bg.png"
        alt="cryptocurrency"
      />
      <div className="con23">
        <div className="con11">
          <p className="para">Coin Type</p>
          <div className="con21">
            <p className="para1">USD</p>
            <p className="para1">EURO</p>
          </div>
        </div>
        <ul className="ulCon">
          {cryptoData.map(e => (
            <CryptocurrencyItem key={e.id} cryptoDetails={e} />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default CryptocurrenciesList
