CREATE DATABASE IF NOT EXISTS api_usuarios;
USE api_usuarios;

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE
);

INSERT INTO usuarios (nome, email) VALUES
('Carlinhos', 'cleide.cavalos@email.com'),
('Humberto Gessinger', 'engenheiros.hawaii@email.com'),
('Samuel Rosa', 'skank@email.com');