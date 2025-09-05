module.exports = {
    HOST: "ep-bitter-mountain-aesji9hm-pooler.c-2.us-east-2.aws.neon.tech",
    USER : "neondb_owner",
    PASSWORD: "npg_uC5UEFKY0hqA",
    DB: "neondb",
    dialect: "postgres",
    pool: {
        max : 5,
        min : 0,
        acquire: 30000,
        idle: 10000
    }
};