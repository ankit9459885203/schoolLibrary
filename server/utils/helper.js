
module.exports = {
    success: function (res, message = "", body = {}) {
        return res.status(200).json({
            success: true,
            status: 200,
            message: message,
            body: body
        });
    },
    failed: function (res, message = "", body = {}) {
        return res.status(400).json({
            success: false,
            status: 400,
            message: message,
            body: body
        });
    },
    error: function (res, message = "", body = {}) {
        return res.status(403).json({
            success: false,
            status: 403,
            message: message,
            body: body
        });
    },

    forbidden: function (res, message = "", body = {}) {
        return res.status(402).json({
            success: false,
            status: 402,
            message: message,
            body: body
        });
    },


      

   
    
}