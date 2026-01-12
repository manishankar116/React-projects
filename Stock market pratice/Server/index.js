const express = require('express')
const app = express();
const cors = require('cors')
const axios = require('axios')
const cheerio = require('cheerio')
app.use(express.json())
app.use(cors('*'))


  

const url = 'https://www.businesstoday.in/stocks'
const markets = []

axios.get(url)
.then((result) => {
    const $ = cheerio.load(result.data);
    $('.ath_lst_lnk').each((i, el) => {
        const stock = $(el);
        markets.push({
            id : i,
            stock : stock.text(),
            link : stock.attr('href')
        })
        
    })
    

}).catch((err) => {
    console.log(err);
    
});

app.get('/markets', async(req, res) => {

    res.json({markets: markets})
 
})

app.post('/get-stock', (req, res) => {
    const {link} = req.body;
    axios.get('https://www.businesstoday.in'+link)
    .then(result => {
        const $ = cheerio.load(result.data);
        const price = $('.cmp_cst').text()
        res.send(price)
    })
    
})

app.post('/update', async(req, res) => {
    const stocks = req.body.stks
    const updatedStocks = []
    console.log(stocks);
    
    try {
        // Create an array of promises for all the stock updates
        const updatePromises = stocks.map(async (stock) => {
            for (let j = 0; j < markets.length; j++) {
                if (stock === markets[j].stock) {
                    const result = await axios.get('https://www.businesstoday.in' + markets[j].link);
                    const $ = cheerio.load(result.data);
                    const price = $('.cmp_cst').text();
                    updatedStocks.push({ stock: markets[j].stock, price: price });
                }
            }
        });

        // Wait for all promises to resolve
        await Promise.all(updatePromises);

        // After all promises are resolved, send the updated stocks
        res.send(updatedStocks);
        console.log(updatedStocks);
        

    } catch (error) {
        console.error(error);
        res.status(500).send('Error fetching stock prices');
    } 

})

app.listen(8000, () => console.log('server started'));
