import { dates } from '/dates.js'
const loadingArea = document.querySelector('.loading-panel')
const apiMessage = document.getElementById('api-message')
const POLYGON_API_KEY = 'AL1iCG3rOaM6MAycbHldyDmOez8CsSzi'
const tickerArr = []
const generateReportBtn = document.querySelector('.generate-report-btn')
generateReportBtn.addEventListener('click', fetchStockData)

document.getElementById('ticker-input-form').addEventListener('submit', (e) => {
    e.preventDefault()
    const tickerInput = document.getElementById('ticker-input')
    if (tickerInput.value.length > 2) {
        generateReportBtn.disabled = false
        const newTickerStr = tickerInput.value
        tickerArr.push(newTickerStr.toUpperCase())
        tickerInput.value = ''
        rendertickers()
    }
    else {
        const label = document.getElementById('label-el')
        label.style.color = 'red'
        label.textContent = "You must add at least one ticker. A ticker is a 3 letter or more code for a stock. E.g TSLA for Tesla."

    }

})

function rendertickers() {
    const tickersDiv = document.querySelector('.ticker-choice-display')
    tickersDiv.innerHTML = ''
    tickerArr.forEach((ticker) => {
        const newTicketSpan = document.createElement('span')
        newTicketSpan.textContent = ticker
        newTicketSpan.classList.add('ticker')
        tickersDiv.appendChild(newTicketSpan)
    })
    
}



async function fetchStockData() {
    document.querySelector('.action-panel').style.display = 'none'
    loadingArea.style.display = 'flex'
    try {
        const stockData = await Promise.all (tickerArr.map(async (ticker) =>{
            const url = `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/day/${dates.startDate}/${dates.endDate}?apiKey=${POLYGON_API_KEY}`
            const response = await fetch(url)
            const data = await response.text()
            const status = await response.status
            if (!response.ok) {
                loadingArea.innerText = 'There was an error fetching stock data.'
            }
            else {
                apiMessage.innerText = 'Creating report...'
                return data
            }
        }))
        fetchReport(stockData.join(''))
    }
    catch (err) {
        loadingArea.innerText = 'There was an error fetching stock data.'
        console.error('error: ', err)
    }

}


async function fetchReport(data) {
}



