const express = require('express');
const router = express.Router();
const Listing = require('../models/Listing');

router.get('/pending',async(req,res)=>{
    const listing = await Listing.find({ status: { $in: ['pending', 'review'] } }).sort({ detectionScore: -1 });
    res.json({ok:true,listing});
});

router.post('/moderate',async(req,res)=>{
    try{
        const {listingId,action}=req.body;
        const listing=await Listing.findById(listingId);
        if(!listing)return res.status(404).json({ok:false,error:'not found'});

        if (action === 'mark-fraud')listing.status='fraud';
        else if(action==='safe')listing.status='safe';
        else if(action==='review')listing.status='review';
        else return res.status(400).json({ok:false,error:'invalid action'});

        await listing.save();
        res.json({ok:true,listing});
    }catch(err){
        console.error(err);
        res.status(500).json({ok:false,error:err.message});
    }
});

module.exports=router;