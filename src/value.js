// Calculate what historic BTC amounts are worth today
// The 10,000 BTC pizza transaction is now worth ~$600M+ at peak prices
function historicValue(btcAmount, currentPrice) {
  return {
    btc: btcAmount,
    usdValue: btcAmount * currentPrice,
    sats: btcAmount * 1e8,
  };
}
// Pizza Day: 10,000 BTC for 2 pizzas (May 22, 2010)
const PIZZA_TX = { btc: 10000, date: '2010-05-22', item: 'Two large pizzas' };
module.exports = { historicValue, PIZZA_TX };
