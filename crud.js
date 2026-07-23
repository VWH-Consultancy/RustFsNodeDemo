const {
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
} = require("@aws-sdk/client-s3");

const client = require("./s3Client");

const bucket = "my-bucket";

async function upload() {
  try {
    await client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: "hello.txt",
        Body: "Hello from RustFS!",
      }),
    );

    console.log("✅ Upload complete");
  } catch (err) {
    console.error(err);
  }
}

async function read() {
  try {
    const response = await client.send(
      new GetObjectCommand({
        Bucket: bucket,
        Key: "hello.txt",
      }),
    );

    const text = await response.Body.transformToString();

    console.log(text);
  } catch (err) {
    console.error(err);
  }
}

async function update() {
  try {
    await client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: "hello.txt",
        Body: "Updated from Node.js!",
      }),
    );

    console.log("✅ Updated");
  } catch (err) {
    console.error(err);
  }
}

async function remove() {
  try {
    await client.send(
      new DeleteObjectCommand({
        Bucket: bucket,
        Key: "hello.txt",
      }),
    );

    console.log("✅ Deleted");
  } catch (err) {
    console.error(err);
  }
}

async function list() {
  try {
    const response = await client.send(
      new ListObjectsV2Command({
        Bucket: bucket,
      }),
    );

    console.log(response.Contents);
  } catch (err) {
    console.error(err);
  }
}

module.exports = {
  upload,
  read,
  update,
  remove,
  list,
};
