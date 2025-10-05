const express=require('express');
const mongoose=require('mongoose');

const core=require('cors');
const bodyParser=require('body-parser');

const reportRoutes=require('./src/routes/report');
const adminRoutes=require('./src/routes/admin');


require('dotenv').config();

const app=express();

app.use(core());
app.use(bodyParser.json({limit:'5mb'}));

const MONGO=process.env.MONGO|| 'mongodb://127.0.0.1:27017/jobfraud';
mongoose.connect(MONGO)
.then(()=>console.log('mongose conntected'))
.catch(err=>console.error(err));

app.use('/api/report/',reportRoutes);
app.use('/api/admin',adminRoutes);

const PORT=process.env.PORT||4000;
app.listen(PORT,()=>console.log(`sever is running on ${PORT}`));

