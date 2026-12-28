/**
 * 4 ilişkisel JSON dizisini birleştirerek eğitim kartları için tek bir yapı döndürür.
 */
export function buildEducationCards({
  departments,
  educations,
  deliveryModes,
  educationOfferings,
}) {
  // Hızlı erişim için lookup Map'leri oluştur
  const departmentMap = new Map(departments.map((d) => [d.id, d]));
  const modeMap = new Map(deliveryModes.map((m) => [m.id, m]));

  // Offering'leri educationId'ye göre grupla (yalnızca aktif olanlar)
  const offeringsByEducation = new Map();
  for (const offering of educationOfferings) {
    if (!offering.isActive) continue;

    const mode = modeMap.get(offering.modeId);
    const enrichedOffering = {
      id: offering.id,
      modeId: offering.modeId,
      modeKey: mode?.key ?? "unknown",
      modeName: mode?.name ?? "Bilinmiyor",
      price: offering.price,
      currency: offering.currency,
      capacity: offering.capacity,
    };

    if (!offeringsByEducation.has(offering.educationId)) {
      offeringsByEducation.set(offering.educationId, []);
    }
    offeringsByEducation.get(offering.educationId).push(enrichedOffering);
  }

  // Kart verilerini oluştur
  return educations.map((edu) => {
    const department = departmentMap.get(edu.departmentId) ?? null;
    const offerings = offeringsByEducation.get(edu.id) ?? [];

    // Kartta "... TL'den başlayan fiyatlarla" göstermek için en düşük fiyat
    const minPrice =
      offerings.length > 0
        ? Math.min(...offerings.map((o) => o.price))
        : null;

    return {
      id: edu.id,
      name: edu.name,
      department: department
        ? { id: department.id, name: department.name }
        : null,
      minPrice,
      currency: offerings[0]?.currency ?? "TRY",
      availableModes: offerings.map((o) => o.modeName),
      offerings,
    };
  });
}
