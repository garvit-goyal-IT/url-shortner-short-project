const shortid= require('shortid')
const URL= require('../models/url')

async function handleGeneraterUserId(req,res){
    const shortId= shortid()
    const body= req.body
    if(!body.url) return res.status(400).send("url is required")
    await URL.create({
        shortID: shortId,
        redirectURL: body.url,
        VisitHitory: []
    })
    return res.json({id: shortId})
}

async function handleRedirectUser(req, res) {
    const shortId = req.params.id;

    const entry = await URL.findOneAndUpdate(
        { shortID: shortId },        
        { 
            $push: {
                visitHistory: { timestamp: Date.now() } 
            }
        },
        { new: true }               
    );

    if (!entry) {
        return res.status(404).send("URL not found");
    }

    return res.redirect(entry.redirectURL);
}


async function handleAnalytics(req,res){
    const shortId= req.params.id
    const result= await URL.findOne({shortID: shortId})
    return res.json({
        totalclicks: result.visitHistory.length,
        analytics: result.visitHistory
    })

}

module.exports={
    handleGeneraterUserId,
    handleRedirectUser,
    handleAnalytics
}