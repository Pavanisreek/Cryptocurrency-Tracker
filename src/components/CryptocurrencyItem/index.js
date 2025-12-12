// Write your JS code here
import './index.css'

const CryptocurrencyItem = props => {
  const {cryptoDetails} = props
  const {currencyLogo, currencyName, usdValue, euroValue} = cryptoDetails

  return (
    <li className="liCon">
      <div className="con2">
        <img src={currencyLogo} alt={currencyName} className="image" />
        <p className="pp">{currencyName}</p>
      </div>
      <div className="con22">
        <p className="p1">{usdValue}</p>
        <p className="p1">{euroValue}</p>
      </div>
    </li>
  )
}

export default CryptocurrencyItem
