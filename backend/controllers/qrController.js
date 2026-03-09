const QRCode = require("qrcode");
const QR = require("../models/QR");
const { nanoid } = require("nanoid");

exports.generateQR = async (req,res)=>{

  const {type,data} = req.body;

  const shortId = nanoid(6);

  const redirectUrl = `http://localhost:5000/r/${shortId}`;

  const qrImage = await QRCode.toDataURL(redirectUrl);

  const qr = await QR.create({
    user:req.user,
    type,
    originalData:data,
    shortId,
    qrImage
  });

  res.json(qr);
}

exports.getUserQRs = async (req,res)=>{
  const qrs = await QR.find({user:req.user});
  res.json(qrs);
}