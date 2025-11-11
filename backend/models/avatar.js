const knex = require("../config/knex");
require("dotenv").config();
const path = require("path");
const fs = require("fs");

const USERS_TABLE = "users";

// Local uploads folder
const UPLOADS_DIR = path.join(__dirname, "../uploads");

// Ensure uploads directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Add avatar image locally
const addAvatarImage = async (email, photoID, fileName, buffer, mimetype) => {
  if (photoID) {
    await removeAvatarImage(photoID);
  }

  // Save file locally
  const filePath = path.join(UPLOADS_DIR, fileName);
  fs.writeFileSync(filePath, buffer);

  // Update DB
  await knex(USERS_TABLE).update({ photoID: fileName }).where({ email });

  const users = await knex(USERS_TABLE).select().where({ email });

  const result = await getAvatarImages(users);

  return result;
};

// Get avatar images (return local file URLs)
const getAvatarImages = async (users) => {
  return users.map((user) => {
    return {
      ...user,
      signedUrl: user.photoID ? `/uploads/${user.photoID}` : null, // points to local folder
    };
  });
};

// Remove avatar image locally
const removeAvatarImage = async (photoID) => {
  if (!photoID) return;

  const filePath = path.join(UPLOADS_DIR, photoID);

  // Delete local file if exists
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  // Update DB
  await knex(USERS_TABLE).update({ photoID: null }).where({ photoID });

  return true;
};

module.exports = {
  addAvatarImage,
  getAvatarImages,
  removeAvatarImage,
};
