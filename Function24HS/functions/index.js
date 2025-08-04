const { onSchedule } = require("firebase-functions/v2/scheduler");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

// Inicializamos la app
initializeApp();
const db = getFirestore();

exports.dailyCheck = onSchedule("every 24 hours", async (event) => {
  const worldsSnapshot = await db.collection("worlds").get();
  const batch = db.batch();

  worldsSnapshot.forEach(doc => {
    const data = doc.data();
    const check = data.check || {};
    let racha = data.racha || 0;
    let life = data.Life || 5;
    let status = data.Status || "Activo";
    let day = data.day || 0;

    const allChecked = Object.values(check).every(value => value === true);

    if (allChecked) {
      racha += 1;
    } else {
      racha = 0;
      life -= 1;
      if (life <= 0) {
        status = "Inactivo";
      }
    }

    const newCheck = {};
    for (const userId in check) {
      newCheck[userId] = false;
    }

    day += 1;

    batch.update(doc.ref, {
      check: newCheck,
      racha,
      Life: life,
      Status: status,
      day,
      lastCheck: Date.now()
    });
  });

  await batch.commit();
  console.log("✅ Daily check completed");
});
