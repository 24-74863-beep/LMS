import pool from '../config/db.js';

export const insert = async (nameOrUser, email, password) => {
    let name = nameOrUser;
    let userEmail = email;
    let userPassword = password;

    if (typeof nameOrUser === 'object' && nameOrUser !== null) {
        name = nameOrUser.name;
        userEmail = nameOrUser.email;
        userPassword = nameOrUser.password;
    }

    const [result] = await pool.query(
        "INSERT INTO `user` (`name`, `email`, `password`) VALUES (?, ?, ?)",
        [name, userEmail, userPassword]
    );

    console.log(`[DATABASE] Matagumpay na na-insert sa MySQL table 'user'! (ID: ${result.insertId || result.affectedRows})`);

    return result.insertId || result.affectedRows || 1;
};

export const findUserByEmail = async (email) => {
    const [rows] = await pool.query(
        "SELECT * FROM user WHERE email = ?",
        [email]
    );
    return rows;
};

export const deleteUserByEmail = async (email) => {
    try {
        const [result] = await pool.query(
            "DELETE FROM user WHERE email = ?",
            [email]
        );
        return result.affectedRows;
    } catch (e) {
        return 0;
    }
};




