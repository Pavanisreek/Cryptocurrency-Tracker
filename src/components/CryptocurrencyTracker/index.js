// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import CryptocurrenciesList from '../CryptocurrenciesList'

import './index.css'

class CryptocurrencyTracker extends Component {
  state = {isLoading: true, cryptoData: []}

  componentDidMount() {
    this.getFetchData()
  }

  getFetchData = async () => {
    const fetchApi = await fetch(
      'https://apis.ccbp.in/crypto-currency-converter',
    )
    const data = await fetchApi.json()
    const formatData = data.map(e => ({
      currencyLogo: e.currency_logo,
      currencyName: e.currency_name,
      euroValue: e.euro_value,
      id: e.id,
      usdValue: e.usd_value,
    }))

    this.setState({cryptoData: formatData, isLoading: false})
  }

  renderData = () => {
    const {cryptoData} = this.state

    return <CryptocurrenciesList cryptoData={cryptoData} />
  }

  render() {
    const {isLoading} = this.state

    return (
      <div className="con">
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="Rings" color="#ffffff" height={80} width={80} />
          </div>
        ) : (
          this.renderData()
        )}
      </div>
    )
  }
}

export default CryptocurrencyTracker
