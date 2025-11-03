const { encryptData, decryptData } = require("../utils/cryptoHelper");
const { Pool } = require("pg");

// Create DB connection pools
const pools = {
  cadastral_analysis: new Pool({
    host: "192.168.5.229",
    user: "deepak",
    password: "deepak_2024",
    database: "cadastral_analysis",
    port: 5432,
  }),

  generic_viewer: new Pool({
    host: "192.168.5.229",
    user: "deepak",
    password: "deepak_2024",
    database: "generic_viewer",
    port: 5432,
  }),
};

// ==================== ENCRYPT ====================
exports.getEncrypt = (req, res) => {
  const jsonData = {
    application_id: "7c395a97-c27c-4f6f-8103-3211cfe744a5",
    area_id: "e3c5ee46-cd26-4c6a-b874-080daa4e1091",
    area_type: "urban",
    lgd_code: "252294",
    searchby: "admintype",
    step_no: 2,
    ward_number: "045",
    ulb_type: "Corporation",
  };
  try {
    const encrypted = encryptData(jsonData);
    res.json({ encrypted });
  } catch (err) {
    res.status(500).json({ error: "Encryption failed", details: err.message });
  }
};

// ==================== DECRYPT & QUERY ====================
exports.getDecrypt = async (req, res) => {
  const encryptedText = req.query.data;
  console.log("test");
  if (!encryptedText) {
    return res.status(400).json({
      error: "Missing encrypted data in query string: ?data=...",
    });
  }

  try {
    // Step 1: Decrypt incoming text
    const decrypted = decryptData(encryptedText);
    const { area_type, lgd_code, ulb_type } = decrypted;

    if (!area_type || !lgd_code) {
      return res.status(400).json({
        error: "Missing 'area_type' or 'lgd_code' in decrypted data.",
      });
    }

    let pool, query, values;

    // Step 2: Choose DB & Query
    if (area_type.toLowerCase() === "village") {
      // Village → generic_viewer DB
      pool = pools.cadastral_analysis;
      query = `
        SELECT json_build_object(
          'type', 'FeatureCollection',
          'features', json_agg(
            json_build_object(
              'type', 'Feature',
              'geometry', ST_AsGeoJSON(the_geom)::json,
              'properties', json_build_object(
                'lgd_villag', lgd_villag,
                'type', type
              )
            )
          )
        ) as geojson
        FROM revenue_village
        WHERE lgd_villag = $1 AND LOWER(type) = LOWER($2);
      `;
      values = [lgd_code, "Village"]; // force correct value
    } else if (area_type.toLowerCase() === "urban") {
      // Urban (e.g., Municipality) → cadastral_analysis DB
      pool = pools.generic_viewer;
      const { ward_number } = decrypted; // extract optional ward_number
      console.log(ward_number);
      query = `
        SELECT json_build_object(
          'type', 'FeatureCollection',
          'features', json_agg(
            json_build_object(
              'type', 'Feature',
              'geometry', ST_AsGeoJSON(the_geom)::json,
              'properties', json_build_object(
                'ulb_lgd_code', ulb_lgd_code,
                'ulb_type', ulb_type,
                'ward_number', ward_number
              )
            )
          )
        ) as geojson
        FROM ulb_gis
        WHERE ulb_lgd_code = $1 AND LOWER(ulb_type) = LOWER($2) AND ($3::text IS NULL OR ward_number = $3::text);

      `;
      values = [lgd_code, ulb_type, ward_number ?? null]; // pass null if ward_number not provided
    }
    // Step 3: Run Query
    const result = await pool.query(query, values);

    res.json({
      decrypted,
      geojson: result.rows[0]?.geojson || null,
    });
  } catch (err) {
    console.error("Decryption or DB error:", err);
    res.status(500).json({
      error: "Decryption or DB operation failed",
      details: err.message,
    });
  }
};
