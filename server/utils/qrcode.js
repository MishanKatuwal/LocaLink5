const QRCode = require("qrcode")

const generateQRCode = async (data) => {
  try {
    const qrCodeDataURL = await QRCode.toDataURL(data)
    return qrCodeDataURL
  } catch (error) {
    console.error("QR Code generation error:", error)
    throw error
  }
}

module.exports = { generateQRCode }
