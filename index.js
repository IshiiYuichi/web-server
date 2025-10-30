const express = require('express')
const app = express()
const path = require('path')

app.use(express.urlencoded({extended:false}))
app.use(express.static(path.join(__dirname, 'public')))

console.log(__dirname)

// app.get('/', (req, res) => {
//   console.log(req);
//   res.send('<h1>トップページ!!</h1>')
// })

app.post('/api/v1/quiz', (req, res) => {
  const answer= req.body.answer
  if(answer === "2"){
    // res.send("<h1>正解です！</h1>")
    res.redirect('/correct.html')
  }else{
    // res.send('<h1>不正解です！</h1>')
    res.redirect('/wrong.html')
  }
  res.send(answer)
})

app.listen(3000, function(){
    console.log('サーバーが起動しました')
})

console.log("最終行")