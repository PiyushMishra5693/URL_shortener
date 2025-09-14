const shortid = require('shortid');

const URL = require("../model/url.js");



async function handleGenerateNewShortURL(req, res) {
    const body = req.body;
    if (!body.url) return res.status(400).json({ err: "url is required" });

    // Check if the URL already exists
    let existing = await URL.findOne({ redirectUrl: body.url });
    let shortID;

    if (existing) {
        shortID = existing.shortId; // reuse existing
    } else {
        shortID = shortid();
        await URL.create({
            shortId: shortID,
            redirectUrl: body.url,
            visitHistory: []
        });
    }

    // Fetch all URLs to display in table
    const allUrls = await URL.find({});
    return res.render("home", { id: shortID, urls: allUrls, req });
}



async function handleGetAnalytics(req,res){

    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId});
    return res.json({totalClicks:result.visitHistory.length,
        analytics : result.visitHistory
    });
}

async function handleGetShortId(req,res){
     const shortId = req.params.shortId;

    const entry= await URL.findOneAndUpdate({
        shortId
    },{
        $push:{
            visitHistory:{
                timestamp:Date.now(),
            }
        }
    })
    return res.redirect(entry.redirectUrl);
}
module.exports ={ handleGenerateNewShortURL,handleGetAnalytics,handleGetShortId}