import bcrypt from "bcrypt";

async function hashPassword(plainText) {
  const saltRounds = 12; // ยิ่งเลขสูง ยิ่งช้า ยิ่งปลอดภัย
  const hashed = await bcrypt.hash(plainText, saltRounds);
  return hashed;
}

async function comparePassword(plainText, hashed) {
  const isMatch = await bcrypt.compare(plainText, hashed);
  return isMatch;
}

// --- Demo ---
const password = "mySecret123";
const hashed = await hashPassword(password);

console.log("Original :", password);
console.log("Hashed   :", hashed);

const correct = await comparePassword("mySecret123", hashed);
const wrong   = await comparePassword("wrongPass",   hashed);

console.log("ใส่รหัสถูก :", correct); // true
console.log("ใส่รหัสผิด :", wrong);   // false