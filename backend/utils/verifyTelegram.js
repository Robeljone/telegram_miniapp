const crypto = require("crypto");

function verifyTelegram(data, botToken) {
    if (!botToken || typeof botToken !== "string") {
        return false;
    }

    if (!data || typeof data !== "object" || !data.hash) {
        return false;
    }

    const secret = crypto
        .createHash("sha256")
        .update(botToken)
        .digest();

    const checkString = Object.keys(data)
        .filter(key => key !== "hash")
        .sort()
        .map(key => `${key}=${data[key]}`)
        .join("\n");

    const hmac = crypto
        .createHmac("sha256", secret)
        .update(checkString)
        .digest("hex");

    return hmac === data.hash;
}

module.exports = verifyTelegram;