const fs = require("fs");
const path = require("path");

// ===== KONFIGURASI =====
const STRAPI_URL = "https://pionir.ugm.ac.id/strapi";
const API_TOKEN =
  "f556f741727d6e9b03a466b121e587225269f03bc743ea46bb01d86043c06433d80d2e8f58830e46f5c29f19ebd92d72e8d44fe6ad41982d63df7ff9d4d987c82ddc6227373700c102e17e98bbaa8cc7623af29387125b7498b60eb6eeae76003542d32f82a1c2edd4bbc470b203bdd9ed3ccf5fcd72b58011350222aaa4674a";
const JSON_FILE = path.join(__dirname, "output", "klasemen.json");
const COLLECTION_NAME = "psg-klasemens"; // Plural form

// ===== FUNGSI HELPER =====
/**
 * Get all existing records dari Strapi
 */
async function getAllRecords() {
  try {
    const response = await fetch(`${STRAPI_URL}/api/${COLLECTION_NAME}?pagination[pageSize]=1000`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    });

    if (response.ok) {
      const result = await response.json();
      return result.data || [];
    }
    return [];
  } catch (error) {
    console.error("Error fetching all records:", error.message);
    return [];
  }
}

/**
 * Cari data yang sudah ada berdasarkan nama kontingen
 */
function findExistingRecord(allRecords, newRecord) {
  return allRecords.find((existing) => {
    const data = existing.attributes || existing;
    const match = data.kontingen === newRecord.kontingen;

    if (match) {
      const recordId = existing.documentId || existing.id;
      console.log(`   🔍 Match found! Existing: ${data.kontingen} (ID: ${recordId})`);
    }

    return match;
  });
}

/**
 * Create new record
 */
async function createRecord(record) {
  const response = await fetch(`${STRAPI_URL}/api/${COLLECTION_NAME}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_TOKEN}`,
    },
    body: JSON.stringify({ data: record }),
  });

  return response;
}

/**
 * Update existing record
 */
async function updateRecord(recordId, record) {
  const response = await fetch(`${STRAPI_URL}/api/${COLLECTION_NAME}/${recordId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_TOKEN}`,
    },
    body: JSON.stringify({ data: record }),
  });

  return response;
}

// ===== FUNGSI UTAMA =====
async function bulkImportKlasemen() {
  try {
    // Validasi file exists
    if (!fs.existsSync(JSON_FILE)) {
      console.error(`❌ File not found: ${JSON_FILE}`);
      process.exit(1);
    }

    // Baca data JSON
    const jsonData = JSON.parse(fs.readFileSync(JSON_FILE, "utf-8"));

    if (!Array.isArray(jsonData) || jsonData.length === 0) {
      console.error("❌ JSON file must contain an array of records");
      process.exit(1);
    }

    console.log("=".repeat(60));
    console.log("🏆 BULK IMPORT/UPDATE KLASEMEN TO STRAPI");
    console.log("=".repeat(60));
    console.log(`📂 File: ${path.basename(JSON_FILE)}`);
    console.log(`📦 Kontingen: ${jsonData.length}`);
    console.log(`🎯 Collection: ${COLLECTION_NAME}`);
    console.log(`🌐 Strapi URL: ${STRAPI_URL}`);
    console.log("=".repeat(60));
    console.log("");

    // Fetch semua existing records dulu
    console.log("⏳ Fetching existing records from Strapi...");
    const allRecords = await getAllRecords();
    console.log(`✅ Found ${allRecords.length} existing records in Strapi`);
    console.log("");

    let createCount = 0;
    let updateCount = 0;
    let errorCount = 0;
    const errors = [];

    // Import/Update setiap record
    for (const [index, record] of jsonData.entries()) {
      const recordNum = index + 1;
      const recordLabel = `${record.kontingen} (🥇${record.emas} 🥈${record.perak} 🥉${record.perunggu})`;

      try {
        console.log(`⏳ [${recordNum}/${jsonData.length}] Processing: ${recordLabel}...`);

        // Cek apakah data sudah ada
        const existingRecord = findExistingRecord(allRecords, record);

        let response;
        let action;

        if (existingRecord) {
          // Data sudah ada, lakukan UPDATE
          const existingData = existingRecord.attributes || existingRecord;
          const recordId = existingRecord.documentId || existingRecord.id;

          console.log(`   📝 Found existing record, updating...`);

          // Debug: tampilkan perubahan medal
          const oldMedals = `🥇${existingData.emas} 🥈${existingData.perak} 🥉${existingData.perunggu}`;
          const newMedals = `🥇${record.emas} 🥈${record.perak} 🥉${record.perunggu}`;
          if (oldMedals !== newMedals) {
            console.log(`   🔄 Medals: ${oldMedals} → ${newMedals}`);
          }

          response = await updateRecord(recordId, record);
          action = "updated";
        } else {
          // Data belum ada, lakukan CREATE
          console.log(`   ➕ No existing record found, creating new...`);
          response = await createRecord(record);
          action = "created";
        }

        if (response.ok) {
          const result = await response.json();
          const resultId = result.data.documentId || result.data.id;
          const updatedAt = result.data.attributes?.updatedAt || result.data.updatedAt;

          // Update last_update dengan nilai updatedAt jika berbeda
          if (updatedAt && record.last_update !== updatedAt) {
            console.log(`   🕒 Updating last_update to: ${updatedAt}`);
            record.last_update = updatedAt;

            // Lakukan update sekali lagi untuk sync last_update
            const syncResponse = await updateRecord(resultId, record);
            if (!syncResponse.ok) {
              console.log(`   ⚠️ Warning: Failed to sync last_update`);
            }
          }

          if (action === "updated") {
            updateCount++;
            console.log(`✅ [${recordNum}/${jsonData.length}] Updated! ID: ${resultId}`);

            // Update local cache
            const cacheIndex = allRecords.findIndex(
              (r) => (r.documentId || r.id) === (existingRecord.documentId || existingRecord.id),
            );
            if (cacheIndex !== -1) {
              allRecords[cacheIndex] = result.data;
            }
          } else {
            createCount++;
            console.log(`✅ [${recordNum}/${jsonData.length}] Created! ID: ${resultId}`);

            // Tambah ke local cache
            allRecords.push(result.data);
          }
        } else {
          errorCount++;
          const error = await response.json();
          const errorMsg = error.error?.message || JSON.stringify(error);
          errors.push({
            record: recordNum,
            data: recordLabel,
            error: errorMsg,
          });
          console.error(`❌ [${recordNum}/${jsonData.length}] Failed: ${errorMsg}`);
        }

        // Delay untuk menghindari rate limiting
        if (recordNum < jsonData.length) {
          await new Promise((resolve) => setTimeout(resolve, 300));
        }
      } catch (error) {
        errorCount++;
        errors.push({
          record: recordNum,
          data: recordLabel,
          error: error.message,
        });
        console.error(`❌ [${recordNum}/${jsonData.length}] Error: ${error.message}`);
      }
    }

    // Tampilkan summary
    console.log("");
    console.log("=".repeat(60));
    console.log("📊 IMPORT/UPDATE SUMMARY");
    console.log("=".repeat(60));
    console.log(`➕ Created: ${createCount}`);
    console.log(`📝 Updated: ${updateCount}`);
    console.log(`❌ Failed: ${errorCount}`);
    console.log(
      `📈 Success Rate: ${(((createCount + updateCount) / jsonData.length) * 100).toFixed(2)}%`,
    );
    console.log("=".repeat(60));

    // Tampilkan detail error jika ada
    if (errors.length > 0) {
      console.log("");
      console.log("❌ ERROR DETAILS:");
      console.log("-".repeat(60));
      errors.forEach((err, i) => {
        console.log(`${i + 1}. Record #${err.record}: ${err.data}`);
        console.log(`   Error: ${err.error}`);
        console.log("-".repeat(60));
      });
    }

    process.exit(errorCount > 0 ? 1 : 0);
  } catch (error) {
    console.error("");
    console.error("💥 FATAL ERROR:");
    console.error(error.message);
    console.error(error.stack);
    console.error("");
    process.exit(1);
  }
}

// ===== VALIDASI TOKEN =====
if (API_TOKEN === "YOUR_API_TOKEN_HERE") {
  console.error("❌ ERROR: Please set your API_TOKEN in the script");
  console.error("");
  console.error("📝 How to get API Token:");
  console.error("1. Login to Strapi Admin");
  console.error("2. Go to Settings → API Tokens");
  console.error("3. Create new API Token with permissions for psg-klasemens");
  console.error("4. Copy the token and paste it in this script");
  console.error("");
  process.exit(1);
}

// ===== JALANKAN IMPORT =====
bulkImportKlasemen();
