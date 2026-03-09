const QR = require("../models/QR");

exports.redirectQR = async (req,res)=>{

  const {id} = req.params;

  const qr = await QR.findOne({shortId:id});

  if(!qr) return res.status(404).send("Not found");

  qr.scans += 1;

  await qr.save();

  res.redirect(qr.originalData);
}

