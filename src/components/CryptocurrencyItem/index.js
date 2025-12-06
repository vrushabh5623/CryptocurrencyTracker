// Write your JS code here
import './index.css'
import {Component} from 'react'

class CryptocurrencyItem extends Component {
  render() {
    const {eachDataItem} = this.props
    const {currencyLogo, currencyName, euroValue, usdValue} = eachDataItem
    console.log(currencyLogo)
    return (
      <li className="flex-container">
        <div className="logo-container">
          <img src={currencyLogo} alt={currencyName} className="logo-image" />
          <p className="name">{currencyName}</p>
        </div>
        <p className="name">{usdValue}</p>
        <p className="name">{euroValue}</p>
      </li>
    )
  }
}

export default CryptocurrencyItem
