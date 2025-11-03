

//   const encryptedText = req.query.data;

//   if (!encryptedText) {
//     return res
//       .status(400)
//       .json({ error: "Missing encrypted data in query string: ?data=..." });
//   }

//   try {
//     // Step 1: Decrypt the incoming text
//     const decrypted = decryptData(encryptedText);
//     const { area_type, village_lgd_code } = decrypted;
//     // console.log(decrypted);

//     if (!area_type || !village_lgd_code) {
//       return res
//         .status(400)
//         .json({ error: "Missing required fields in decrypted data." });
//     }

//     // Step 2: Query the database for GeoJSON
//     const query = `
//       SELECT json_build_object(
//         'type', 'FeatureCollection',
//         'features', json_agg(
//           json_build_object(
//             'type', 'Feature',
//             'geometry', ST_AsGeoJSON(the_geom)::json,
//             'properties', json_build_object(
//               'ulb_lgd_code', ulb_lgd_code,
//               'ulb_type', ulb_type
//             )
//           )
//         )
//       ) as geojson
//       FROM ulb_gis
//       WHERE ulb_lgd_code = $1 AND ulb_type = $2;
//     `;

//     const values = [village_lgd_code, area_type];

//     const result = await pool.query(query, values);
//     // console.log(result.rows[0].geojson);

//     res.json({
//       decrypted,
//       geojson: result.rows[0].geojson,
//     });
//   } catch (err) {
//     console.error("Decryption or DB error:", err);
//     res.status(500).json({
//       error: "Decryption or DB operation failed",
//       details: err.message,
//     });
//   }
// };
