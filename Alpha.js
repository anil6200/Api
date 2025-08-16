const express=require('express');
const bodyParser=require('body-parser');
const app=express();
app.use(bodyParser.json());

app.listen(2000,()=>{
    console.log("Port Started");
})
app.get('/api/getmyname',(request,response)=>{
    const{Date,Name,Phone}=request.body;
    console.log(Date);
    console.log(Name);
    console.log(Phone);
    response.send("Hey Anil detail submitted")
})
app.post('/api/address',(request,response)=>{
    const {Name,Age,Address,State,Country,Zip}=request.body;
    console.log(Name);
    console.log(Age);
    console.log(Address);
    console.log(State);
    console.log(Country);
    console.log(Zip);
    response.send('Data Submitted')
})
app.post('/api/addcountry',(request,response)=>{
    const{Country_Name,Phone_Number}=request.body;
    console.log(Country_Name);
    console.log(Phone_Number);
    response.send("Details Submitted")
});