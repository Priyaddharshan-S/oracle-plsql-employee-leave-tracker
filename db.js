const oracledb = require("oracledb");

async function connect() {
  return await oracledb.getConnection({
    user: "system",
    password: "*****",
    connectString: "localhost/XEPDB1"
  });
}

module.exports = connect;
