import express from 'express';

const app = express ();
const Port = process.env.PORT || 3000;
app.get('/', (req, res) => {
  res.json({
    message: "hello from a container", 
    service : 'hello-node',
    pod:process.env.POD_NAME || 'unknown',
    time : new Date().toISOString()
  })
});

app.get('/readvz', (req, res)=>res.status(200).send('ready'));
app.get('/livevz', (req, res)=>res.status(200).send('alive'));
app.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});