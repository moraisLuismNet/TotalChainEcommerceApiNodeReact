require('dotenv').config();

const getSequelizeConfig = () => {
  const provider = process.env.DB_PROVIDER || "PostgreSQL";
  
  let dialect;
  let connectionString;

  switch (provider) {
    case "PostgreSQL":
      dialect = "postgres";
      connectionString = process.env.DB_POSTGRESQL_CONNECTION || 
        `Host=${process.env.DB_HOST || 'localhost'};Database=${process.env.DB_DATABASE};Username=${process.env.DB_USER};Password=${process.env.DB_PASSWORD};Port=${process.env.DB_PORT || '5432'}`;
      break;
    case "MySQL":
      dialect = "mysql";
      connectionString = process.env.DB_MYSQL_CONNECTION || "";
      break;
    case "SqlServer":
      dialect = "mssql";
      connectionString = process.env.DB_SQLSERVER_CONNECTION || "";
      break;
    case "SQLite":
      dialect = "sqlite";
      connectionString = process.env.DB_SQLITE_CONNECTION || "";
      break;
    default:
      throw new Error(`Unsupported database provider: ${provider}`);
  }

  const parseConnectionString = (connString) => {
    const params = {};
    connString.split(";").forEach((pair) => {
      const [key, value] = pair.split("=");
      if (key && value) {
        params[key.trim().toLowerCase()] = value.trim();
      }
    });
    return params;
  };

  if (dialect === "sqlite" && connectionString.startsWith("Data Source=")) {
    return {
      dialect: 'sqlite',
      storage: connectionString.replace("Data Source=", "").replace(";", ""),
      logging: process.env.NODE_ENV !== "production" ? console.log : false,
    };
  }

  const params = parseConnectionString(connectionString);
  const defaultPorts = {
    postgres: "5432",
    mysql: "3306",
    mssql: "1433",
  };

  return {
    dialect: dialect,
    host: params.host || params.server,
    port: parseInt(params.port || defaultPorts[dialect] || "5432"),
    username: params.username || params.user || params["user id"],
    password: params.password,
    database: params.database || params["initial catalog"],
    logging: process.env.NODE_ENV !== "production" ? console.log : false,
    define: {
      timestamps: false,
      freezeTableName: true,
      underscored: false,
    },
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  };
};

module.exports = {
  development: getSequelizeConfig(),
  test: getSequelizeConfig(),
  production: {
    ...getSequelizeConfig(),
    logging: false,
  }
};
