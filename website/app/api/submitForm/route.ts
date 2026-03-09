import clientPromise from "../../../lib/mongodb";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName,
      companyName,
      website,
      country,
      industry,
      email,
      phone,
      positionTitle,
      decisionMaker,
      budgetRange,
      timeline,
      lookingFor,
      briefDescription,
    } = body;

    // REQUIRED FIELDS VALIDATION
    const requiredFields = [
      "fullName",
      "companyName",
      "country",
      "industry",
      "email",
      "positionTitle",
      "budgetRange",
    ];

    for (const field of requiredFields) {
      if (!body[field] || body[field].toString().trim() === "") {
        return Response.json({ error: `Field "${field}" is required` }, { status: 400 });
      }
    }

    const client = await clientPromise;
    const db = client.db("aiRequirementDB");

    const result = await db.collection("requirements").insertOne({
      fullName: fullName.trim(),
      companyName: companyName.trim(),
      website: website?.trim() || "",
      country: country.trim(),
      industry: industry.trim(),
      email: email.trim(),
      phone: phone?.trim() || "",
      positionTitle: positionTitle.trim(),
      decisionMaker: decisionMaker?.trim() || "",
      budgetRange: budgetRange.trim(),
      timeline: timeline?.trim() || "",
      lookingFor: lookingFor?.trim() || "",
      briefDescription: briefDescription?.trim() || "",
      createdAt: new Date(),
    });

    return Response.json(
      { message: "Form submitted successfully", id: result.insertedId },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("API Error:", error);
    return Response.json({ error: error instanceof Error ? error.message : "Internal server error" }, { status: 500 });
  }
}
