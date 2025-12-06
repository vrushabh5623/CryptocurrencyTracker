// Write your JS code here
import {Component} from 'react'
import CryptocurrencyItem from '../CryptocurrencyItem'
import './index.css'

class CryptocurrencyList extends Component {
  render() {
    const {dataList} = this.props
    // console.log(dataList)
    return (
      <div className="div-container">
        <div className="table1">
          <h1 className="table-name">Coin Type</h1>
          <h1 className="table-name">USD</h1>
          <h1 className="table-name">EURO</h1>
        </div>
        <ul className="ul-list">
          {dataList.map(eachItem => (
            <CryptocurrencyItem eachDataItem={eachItem} key={eachItem.id} />
          ))}
        </ul>
      </div>
    )
  }
}

export default CryptocurrencyList
