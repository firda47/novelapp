import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "../../auth/[...nextauth]/route";
import { revalidatePath } from "next/cache";

const s3Client = new S3Client({
  endpoint: "http://109.123.234.103:9001",
  region: "us-east-1",
  credentials: {
    accessKeyId: "admin",
    secretAccessKey: "password",
  },
  forcePathStyle: true,
});

export async function POST(request: Request) {
  // console.log("Received POST request");

  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken || !session.user?.user_id) {
    // console.log("Unauthorized access attempt");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // console.log(
  //   "User authenticated successfully, user_id:",
  //   session.user.user_id
  // );

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const bucket = formData.get("bucket") as string;
    const novelId = formData.get("novel_id") as string | null;

    // Validasi input
    if (!file || !bucket) {
      // console.log("Missing file or bucket", file, bucket);
      return NextResponse.json(
        { error: "Missing file or bucket" },
        { status: 400 }
      );
    }
    if (!["users", "novels", "official", "audios"].includes(bucket)) {
      // console.log("Invalid bucket:", bucket);
      return NextResponse.json(
        { error: "Invalid bucket, must be 'users' or 'novels'" },
        { status: 400 }
      );
    }
    if (bucket === "novels" && !novelId) {
      // console.log("Missing novelId for novels bucket");
      return NextResponse.json(
        { error: "novelId is required for novels bucket" },
        { status: 400 }
      );
    }
    // console.log("File, bucket, and novelId (if applicable) received");

    // Validasi file
    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/svg+xml",
      "audio/mpeg",
      "audio/wav",
      "audio/ogg",
    ];
    if (!allowedTypes.includes(file.type)) {
      // console.log("Invalid file type:", file.type);
      return NextResponse.json({ error: "Invalid file type" }, { status: 400 });
    }
    // console.log("File type is valid");

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      // console.log("File too large:", file.size);
      return NextResponse.json({ error: "File too large" }, { status: 400 });
    }
    // console.log("File size is acceptable");

    // Tentukan path berdasarkan bucket
    const timestamp = Date.now();
    const randomString = crypto.randomUUID();
    const extension = file.name.split(".").pop();
    let storagePath: string;

    if (bucket === "users") {
      storagePath = `${session.user.user_id}/photo-url/${timestamp}-${randomString}.${extension}`;
    } else if (bucket === "novels") {
      storagePath = `${novelId}/cover-image/${timestamp}-${randomString}.${extension}`;
    } else if (bucket === "official") {
      storagePath = `${timestamp}-${randomString}.${extension}`;
    } else if (bucket === "audios") {
      storagePath = `${timestamp}-${randomString}.${extension}`;
    } else {
      return NextResponse.json({ error: "Invalid bucket" }, { status: 400 });
    }

    const params = {
      Bucket: bucket,
      Key: storagePath,
      Body: Buffer.from(await file.arrayBuffer()),
      ContentType: file.type,
    };

    // console.log("Uploading file to S3:", params);
    const resp = await s3Client.send(new PutObjectCommand(params));

    if (resp.$metadata.httpStatusCode !== 200) {
      // console.log(
      //   "Failed to upload image Code:",
      //   resp.$metadata.httpStatusCode
      // );
      return NextResponse.json(
        {
          error: `Failed to upload image Code: ${resp.$metadata.httpStatusCode} `,
        },
        { status: 500 }
      );
    }
    // console.log("File uploaded successfully");
    const downloadURL = `https://storage.fiksiplus.com/${bucket}/${storagePath}`;

    if (bucket === "official") {
      revalidatePath(`/dashboard/storages/${bucket}`);
    }
    return NextResponse.json(
      { url: downloadURL, path: storagePath },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: `Failed to upload image ${error?.message}` },
      { status: 500 }
    );
  }
}
