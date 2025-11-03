const axios = require("axios");

exports.getProduct = (req, res) => {
  res.status(200).json({
    success: true,
    message: "product data retrieved successfully",
  });
};

function getLayerResponse(res) {
  return {
    data: res,
    success: true,
    message: "Layer details sent successfully",
  };
}

exports.getLayerDetails = async (req, res) => {
  const LayerDetails = req.body;

  console.log("? LayerDetails received:", LayerDetails);

  if (!LayerDetails || Object.keys(LayerDetails).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Error: Layer details are missing in the request body",
    });
  }

  try {
    // Wait for sendLayerDetails to finish and capture its response
    const forwardedResponse = await exports.sendLayerDetails(LayerDetails);

    // Return both your confirmation + forwarded API response
      console.log("? getLayerDetails resonse", forwardedResponse);
    return res.status(200).json({
      success: true,
      message: " getLayerDetails Data received and forwarded getLayerDetails successfully ?",
      forwardedResponse,  // ?? the response you showed (status, return_url, error)
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to forward data",
      error: error.response?.data || error.message,
    });
  }
};


// ? Forward function
exports.sendLayerDetails = async (LayerDetails) => {
  try {
    const response = await axios.post(
      "https://row-dev.vertace.org/api/rest/gis/response",
      LayerDetails,
      {
        headers: {
          "Content-Type": "application/json",
          key: "GIS@RoW2025DevKey",
        },
      }
    );

    
    return response.data; // ?? return only the body
  } catch (error) {
    console.error("? sendLayerDetails Error forwarding data:", error.response?.data || error.message);
    throw error; // ?? rethrow so caller can handle
  }
};