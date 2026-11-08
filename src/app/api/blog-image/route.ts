import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const folder = searchParams.get("folder");
  const imageName = searchParams.get("image");

  if (!folder || !imageName) {
    return new NextResponse("Parámetros faltantes", { status: 400 });
  }

  // Sanitizar rutas por seguridad contra Directory Traversal
  const safeFolder = path.basename(folder);
  const safeImage = path.basename(imageName);

  const imagePath = path.join(
    process.cwd(),
    "content",
    "blogs",
    safeFolder,
    safeImage,
  );

  if (!fs.existsSync(imagePath)) {
    return new NextResponse("Imagen no encontrada", { status: 404 });
  }

  try {
    const fileBuffer = fs.readFileSync(imagePath);

    let contentType = "image/jpeg";
    if (safeImage.endsWith(".png")) contentType = "image/png";
    if (safeImage.endsWith(".webp")) contentType = "image/webp";
    if (safeImage.endsWith(".gif")) contentType = "image/gif";

    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    return new NextResponse("Error al leer la imagen", { status: 500 });
  }
}
