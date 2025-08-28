/* 2025-08-28 10:19:55 [26 ms] */ 
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
/* 2025-08-28 10:25:59 [8 ms] */ 
CREATE TABLE users (
    id UUID DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    kelas VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

select * from users;
/* 2025-08-28 12:41:34 [33 ms] */ 

