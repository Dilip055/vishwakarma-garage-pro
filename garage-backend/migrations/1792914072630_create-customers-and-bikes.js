
export const up = (pgm) => {
  pgm.createTable("customers", {
    id: {
      type: "bigint",
      primaryKey: true,
      generated: { type: "identity", sequenceGeneratedBy: "always" },
    },
    full_name: {
      type: "varchar(100)",
      notNull: true,
    },
    phone: {
      type: "varchar(15)",
      notNull: true,
      unique: true,
    },
    email: {
      type: "varchar(255)",
    },
    created_at: {
      type: "timestamptz",
      notNull: true,
      default: pgm.func("now()"),
    },
  });

  pgm.createTable("bikes", {
    id: {
      type: "bigint",
      primaryKey: true,
      generated: { type: "identity", sequenceGeneratedBy: "always" },
    },
    customer_id: {
      type: "bigint",
      notNull: true,
      references: "customers",
      onDelete: "CASCADE",
    },
    brand: {
      type: "varchar(100)",
      notNull: true,
    },
    model: {
      type: "varchar(100)",
      notNull: true,
    },
    registration_number: {
      type: "varchar(20)",
      unique: true,
    },
    created_at: {
      type: "timestamptz",
      notNull: true,
      default: pgm.func("now()"),
    },
  });
};

export const down = (pgm) => {
  pgm.dropTable("bikes");
  pgm.dropTable("customers");
};
