function sendResponse(res, status, message, data){
    let responseData = {
        "message": message,
        "data": data
    }

    if(status == 200 || status == 201 ) responseData.status = true;
    else status = false;
        

    res
    .status(status)
    .send(responseData)
}

module.exports = sendResponse;
