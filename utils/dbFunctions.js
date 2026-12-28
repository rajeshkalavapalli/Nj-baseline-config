const { poolPromise } = require("../config/db");

// { RoleName: "Teacher", IsActive: "YES" }  ->  RoleName = @RoleName AND IsActive = @IsActive
const makePairs = (object, request, joinWith) => {
    return Object.keys(object)
        .map((name) => {
            request.input(name, object[name]);
            return `${name} = @${name}`;
        })
        .join(joinWith);
};

// Returns one row, or null when nothing matches
const getItem = async (tableName, where) => {
    try {
        const pool = await poolPromise;
        const request = pool.request();
        const condition = makePairs(where, request, " AND ");

        const result = await request.query(`SELECT * FROM ${tableName} WHERE ${condition}`);
        return result.recordset[0] || null;
    } catch (error) {
        console.log(`getItem ${tableName} failed:`, error.message);
        throw error;
    }
};

// Returns every row as an array
const getAllItems = async (tableName) => {
    try {
        const pool = await poolPromise;

        const result = await pool.request().query(`SELECT * FROM ${tableName}`);
        return result.recordset;
    } catch (error) {
        console.log(`getAllItems ${tableName} failed:`, error.message);
        throw error;
    }
};

// Returns the saved row, with its new GUID
const insertItem = async (tableName, data) => {
    try {
        const pool = await poolPromise;
        const request = pool.request();
        const names = Object.keys(data);

        names.forEach((name) => request.input(name, data[name]));

        const result = await request.query(`
            INSERT INTO ${tableName} (${names.join(", ")})
            OUTPUT INSERTED.*
            VALUES (@${names.join(", @")})
        `);
        return result.recordset[0];
    } catch (error) {
        console.log(`insertItem ${tableName} failed:`, error.message);
        throw error;
    }
};

// Returns how many rows changed
const updateItem = async (tableName, data, where) => {
    try {
        const pool = await poolPromise;
        const request = pool.request();
        const changes = makePairs(data, request, ", ");
        const condition = makePairs(where, request, " AND ");

        const result = await request.query(`UPDATE ${tableName} SET ${changes} WHERE ${condition}`);
        return result.rowsAffected[0];
    } catch (error) {
        console.log(`updateItem ${tableName} failed:`, error.message);
        throw error;
    }
};

// Returns how many rows were deleted
const deleteItem = async (tableName, where) => {
    try {
        const pool = await poolPromise;
        const request = pool.request();
        const condition = makePairs(where, request, " AND ");

        const result = await request.query(`DELETE FROM ${tableName} WHERE ${condition}`);
        return result.rowsAffected[0];
    } catch (error) {
        console.log(`deleteItem ${tableName} failed:`, error.message);
        throw error;
    }
};

// For JOINs and any query the functions above can't do
const customQuery = async (sqlQuery, inputs = {}) => {
    try {
        const pool = await poolPromise;
        const request = pool.request();

        Object.keys(inputs).forEach((name) => request.input(name, inputs[name]));

        const result = await request.query(sqlQuery);
        return result.recordset || result.rowsAffected;
    } catch (error) {
        console.log("customQuery failed:", error.message);
        throw error;
    }
};

module.exports = { getItem, getAllItems, insertItem, updateItem, deleteItem, customQuery };
